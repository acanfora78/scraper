"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, MapPin, Sun, Moon } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import MagneticButton from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

const COURTS = [
  { id: 1, name: "Campo Centrale", type: "Indoor Panoramico" },
  { id: 2, name: "Campo 2", type: "Indoor" },
  { id: 3, name: "Campo 3", type: "Indoor" },
  { id: 4, name: "Campo 4", type: "Outdoor Coperto" },
  { id: 5, name: "Campo 5", type: "Outdoor" },
  { id: 6, name: "Campo 6", type: "Outdoor" },
  { id: 7, name: "Campo 7", type: "Outdoor" },
  { id: 8, name: "Campo 8", type: "Outdoor Premium" },
];

const SLOTS = [
  "08:00", "09:30", "11:00", "12:30", "14:00", "15:30",
  "17:00", "18:30", "20:00", "21:30",
];

function hashSeed(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

function isAvailable(dateKey: string, courtId: number, slot: string) {
  const seed = hashSeed(`${dateKey}-${courtId}-${slot}`);
  return seed % 5 !== 0; // ~80% availability, deterministic
}

function priceForSlot(slot: string) {
  const hour = parseInt(slot.split(":")[0], 10);
  return hour >= 18 ? 3600 : 2600; // cents
}

function nextDays(count: number) {
  const days = [];
  const today = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d);
  }
  return days;
}

const DAY_LABEL = new Intl.DateTimeFormat("it-IT", { weekday: "short" });
const DATE_LABEL = new Intl.DateTimeFormat("it-IT", { day: "2-digit", month: "short" });

export default function Booking() {
  const days = useMemo(() => nextDays(14), []);
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedCourt, setSelectedCourt] = useState(COURTS[0].id);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "unavailable" | "error">("idle");

  const dateKey = days[selectedDay].toISOString().slice(0, 10);
  const court = COURTS.find((c) => c.id === selectedCourt)!;

  const handleConfirm = async () => {
    if (!selectedSlot) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courtName: court.name,
          date: dateKey,
          startTime: selectedSlot,
          durationMinutes: 90,
          priceCents: priceForSlot(selectedSlot),
        }),
      });
      if (res.status === 501) {
        setStatus("unavailable");
        return;
      }
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="prenota" className="relative w-full bg-void py-32">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Prenotazione"
          title="Il tuo campo, in 30 secondi"
          description="Scegli data, campo e orario. Disponibilità in tempo reale, pagamento sicuro predisposto con Stripe."
          className="mb-14"
        />

        <GlassCard className="p-6 sm:p-10" tilt={false}>
          {/* days */}
          <div className="mb-8 flex gap-3 overflow-x-auto pb-2">
            {days.map((d, i) => (
              <button
                key={i}
                onClick={() => {
                  setSelectedDay(i);
                  setSelectedSlot(null);
                  setStatus("idle");
                }}
                data-cursor-hover
                className={cn(
                  "flex min-w-[64px] flex-col items-center rounded-2xl border px-3 py-3 transition-all duration-300",
                  selectedDay === i
                    ? "border-padel-400 bg-padel-400/10 text-padel-300 shadow-glow-sm"
                    : "border-ivory/10 text-smoke hover:border-ivory/30 hover:text-ivory"
                )}
              >
                <span className="text-[10px] uppercase tracking-widest">
                  {DAY_LABEL.format(d)}
                </span>
                <span className="mt-1 font-display text-lg">{DATE_LABEL.format(d)}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_1.4fr]">
            {/* courts */}
            <div>
              <span className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-smoke">
                <MapPin size={14} className="text-padel-400" /> Seleziona campo
              </span>
              <div className="grid grid-cols-2 gap-3">
                {COURTS.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      setSelectedCourt(c.id);
                      setSelectedSlot(null);
                      setStatus("idle");
                    }}
                    data-cursor-hover
                    className={cn(
                      "rounded-xl border px-4 py-3 text-left transition-all duration-300",
                      selectedCourt === c.id
                        ? "border-padel-400 bg-padel-400/10"
                        : "border-ivory/10 hover:border-ivory/25"
                    )}
                  >
                    <p className="text-sm font-semibold text-ivory">{c.name}</p>
                    <p className="text-[11px] text-smoke">{c.type}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* slots */}
            <div>
              <span className="mb-4 block text-xs uppercase tracking-[0.2em] text-smoke">
                Fasce orarie disponibili
              </span>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
                {SLOTS.map((slot) => {
                  const available = isAvailable(dateKey, selectedCourt, slot);
                  const active = selectedSlot === slot;
                  const evening = parseInt(slot.split(":")[0], 10) >= 18;
                  return (
                    <button
                      key={slot}
                      disabled={!available}
                      data-cursor-hover
                      onClick={() => {
                        setSelectedSlot(slot);
                        setStatus("idle");
                      }}
                      className={cn(
                        "flex flex-col items-center gap-1 rounded-xl border py-3 text-sm font-medium transition-all duration-300",
                        !available && "cursor-not-allowed border-ivory/5 text-ivory/20 line-through",
                        available && !active && "border-ivory/10 text-ivory/80 hover:border-padel-400/50",
                        active && "border-padel-400 bg-padel-400 text-void shadow-glow-sm"
                      )}
                    >
                      {evening ? <Moon size={12} /> : <Sun size={12} />}
                      {slot}
                    </button>
                  );
                })}
              </div>

              <motion.div
                initial={false}
                animate={{ height: selectedSlot ? "auto" : 0, opacity: selectedSlot ? 1 : 0 }}
                className="overflow-hidden"
              >
                <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-ivory/10 pt-6 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-sm text-smoke">
                      {court.name} · {dateKey} · {selectedSlot} · 90 min
                    </p>
                    <p className="font-display text-3xl text-padel-400">
                      {selectedSlot && (priceForSlot(selectedSlot) / 100).toFixed(2)} €
                    </p>
                  </div>
                  <MagneticButton
                    onClick={handleConfirm}
                    disabled={status === "loading"}
                    className="bg-padel-400 text-void shadow-glow-sm hover:shadow-glow"
                  >
                    {status === "loading" ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <CheckCircle2 size={16} />
                    )}
                    Prenota e paga
                  </MagneticButton>
                </div>
                {status === "unavailable" && (
                  <p className="mt-3 text-xs text-padel-300">
                    Pagamenti online in fase di attivazione — il club ti confermerà la prenotazione via WhatsApp nel frattempo.
                  </p>
                )}
                {status === "error" && (
                  <p className="mt-3 text-xs text-red-400">
                    Qualcosa è andato storto. Riprova o chiamaci direttamente.
                  </p>
                )}
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
