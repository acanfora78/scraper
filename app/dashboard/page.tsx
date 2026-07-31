import { Trophy, Swords, Clock, TrendingUp, Lock, CheckCircle2 } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import SectionHeading from "@/components/ui/SectionHeading";
import XPBar from "@/components/dashboard/XPBar";
import { PLAYER, BADGES, BOOKING_HISTORY } from "@/lib/player-data";

export const metadata = {
  title: "Dashboard Giocatore — VLC Padel Club",
};

const STATS = [
  { icon: Swords, label: "Partite", value: PLAYER.matchesPlayed },
  { icon: Trophy, label: "Vittorie", value: PLAYER.wins },
  { icon: TrendingUp, label: "Win rate", value: Math.round((PLAYER.wins / PLAYER.matchesPlayed) * 100), suffix: "%" },
  { icon: Clock, label: "Ore in campo", value: PLAYER.hoursPlayed },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen w-full bg-void pb-32 pt-40">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Area riservata"
          title={`Bentornato, ${PLAYER.name.split(" ")[0]}`}
          description="Il tuo profilo giocatore: statistiche, badge e storico prenotazioni, aggiornati in tempo reale."
          className="mb-14"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <GlassCard className="p-6 lg:col-span-2">
            <XPBar level={PLAYER.level} xp={PLAYER.xp} xpToNext={PLAYER.xpToNext} />
          </GlassCard>
          <GlassCard className="flex flex-col items-center justify-center p-6 text-center">
            <span className="text-xs uppercase tracking-widest text-smoke">
              Ranking interno
            </span>
            <p className="font-display text-5xl text-padel-400">#{PLAYER.rank}</p>
            <p className="text-xs text-smoke">su {PLAYER.totalPlayers} giocatori</p>
          </GlassCard>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {STATS.map((stat) => (
            <GlassCard key={stat.label} className="flex flex-col items-start gap-3 p-6">
              <stat.icon size={18} className="text-padel-400" />
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                className="font-display text-3xl text-ivory"
              />
              <span className="text-xs uppercase tracking-widest text-smoke">
                {stat.label}
              </span>
            </GlassCard>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.2fr]">
          <GlassCard className="p-6">
            <h3 className="mb-5 font-display text-2xl text-ivory">Badge</h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {BADGES.map((badge) => (
                <div
                  key={badge.name}
                  className={`flex flex-col items-center gap-2 rounded-xl border px-3 py-5 text-center transition-colors ${
                    badge.unlocked
                      ? "border-padel-400/40 bg-padel-400/5"
                      : "border-ivory/5 opacity-40"
                  }`}
                >
                  {badge.unlocked ? (
                    <CheckCircle2 size={20} className="text-padel-400" />
                  ) : (
                    <Lock size={20} className="text-smoke" />
                  )}
                  <span className="text-[11px] leading-tight text-ivory/80">
                    {badge.name}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="mb-5 font-display text-2xl text-ivory">Storico prenotazioni</h3>
            <ul className="flex flex-col divide-y divide-ivory/5">
              {BOOKING_HISTORY.map((b, i) => (
                <li key={i} className="flex items-center justify-between py-3 text-sm">
                  <div>
                    <p className="text-ivory">{b.court} · {b.time}</p>
                    <p className="text-xs text-smoke">{b.date}</p>
                  </div>
                  <span
                    className={`text-xs font-medium ${
                      b.result.startsWith("Vittoria") ? "text-padel-400" : "text-smoke"
                    }`}
                  >
                    {b.result}
                  </span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </div>
    </main>
  );
}
