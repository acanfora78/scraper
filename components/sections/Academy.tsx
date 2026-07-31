"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Star, Calendar } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import MagneticButton from "@/components/ui/MagneticButton";

const COACHES = [
  {
    name: "Marco Fedele",
    role: "Head Coach · FIT Livello 3",
    photo: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=800&auto=format&fit=crop",
    winRate: 92,
    students: 140,
    certs: ["FIP Coach", "Preparatore Atletico"],
  },
  {
    name: "Elena Bruni",
    role: "Coach Agonisti",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop",
    winRate: 88,
    students: 96,
    certs: ["FIP Coach", "Ex Top-50 ITF"],
  },
  {
    name: "Davide Conti",
    role: "Coach Junior & Principianti",
    photo: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?q=80&w=800&auto=format&fit=crop",
    winRate: 85,
    students: 210,
    certs: ["FIP Coach", "Mental Coach"],
  },
];

export default function Academy() {
  return (
    <section id="academy" className="relative w-full bg-void py-32">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Academy"
          title="Impara dai migliori"
          description="Maestri certificati FIP, percorsi personalizzati per ogni livello: dal primo colpo di racchetta al circuito agonistico."
          className="mb-16"
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {COACHES.map((coach, i) => (
            <motion.div
              key={coach.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <GlassCard tilt className="h-full p-0">
                <div className="relative h-72 w-full overflow-hidden rounded-t-3xl">
                  <Image
                    src={coach.photo}
                    alt={coach.name}
                    fill
                    sizes="(min-width: 768px) 33vw, 90vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-void via-void/10 to-transparent" />
                  <div className="absolute bottom-4 left-5">
                    <h3 className="font-display text-2xl text-ivory">{coach.name}</h3>
                    <p className="text-xs uppercase tracking-widest text-padel-300">
                      {coach.role}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-5 p-6">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-smoke">
                      <Star size={14} className="text-padel-400" />
                      Win rate allievi
                    </div>
                    <span className="font-display text-lg text-ivory">{coach.winRate}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-ivory/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${coach.winRate}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                      className="h-full rounded-full bg-padel-400"
                    />
                  </div>

                  <div className="flex items-center justify-between text-sm text-smoke">
                    <span>{coach.students} allievi seguiti</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {coach.certs.map((cert) => (
                      <span
                        key={cert}
                        className="flex items-center gap-1 rounded-full border border-ivory/10 px-3 py-1 text-[11px] text-smoke"
                      >
                        <Award size={11} className="text-padel-400" />
                        {cert}
                      </span>
                    ))}
                  </div>

                  <MagneticButton
                    as="a"
                    href="#prenota"
                    strength={0.3}
                    className="mt-2 w-full border border-ivory/15 text-ivory hover:border-padel-400/60 hover:bg-padel-400/5"
                  >
                    <Calendar size={15} /> Prenota lezione
                  </MagneticButton>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
