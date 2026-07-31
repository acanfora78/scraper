"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import GlassCard from "@/components/ui/GlassCard";

const STATS = [
  { value: 8, suffix: "", label: "Campi panoramici" },
  { value: 42000, suffix: "+", label: "Ore giocate / anno" },
  { value: 1250, suffix: "+", label: "Membri attivi" },
  { value: 36, suffix: "", label: "Tornei disputati" },
];

const IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=1200&auto=format&fit=crop",
    alt: "Campo da padel illuminato di notte",
    className: "col-span-7 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?q=80&w=800&auto=format&fit=crop",
    alt: "Giocatore di padel in azione",
    className: "col-span-5",
  },
  {
    src: "https://images.unsplash.com/photo-1519861531473-9200262188bf?q=80&w=800&auto=format&fit=crop",
    alt: "Racchetta e palline da padel",
    className: "col-span-5",
  },
];

const revealVariants = {
  hidden: { opacity: 0, y: 60, clipPath: "inset(0 0 100% 0)" },
  visible: {
    opacity: 1,
    y: 0,
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function ClubStats() {
  return (
    <section id="club" className="relative w-full bg-void py-32">
      <div className="container-premium grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Il Club"
            title="Non è solo un circolo"
            description="VLC Padel Club nasce per chi vuole vivere il padel come esperienza totale: campi di livello internazionale, community attiva e un academy che forma dai principianti agli agonisti."
          />

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-2">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <GlassCard className="p-6" glow>
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    className="font-display text-4xl text-padel-400 sm:text-5xl"
                  />
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-smoke">
                    {stat.label}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4">
          {IMAGES.map((img, i) => (
            <motion.div
              key={img.src}
              variants={revealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10%" }}
              transition={{ delay: i * 0.15 }}
              className={`${img.className} relative aspect-[4/3] overflow-hidden rounded-2xl`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover transition-transform duration-700 ease-premium hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/40 via-transparent to-transparent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
