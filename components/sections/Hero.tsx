"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import dynamic from "next/dynamic";
import RevealText from "@/components/ui/RevealText";
import MagneticButton from "@/components/ui/MagneticButton";

const ParticleField = dynamic(() => import("@/components/ui/ParticleField"), {
  ssr: false,
});

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  useEffect(() => setReady(true), []);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden bg-void"
    >
      {/* cinematic background */}
      <motion.div
        style={{ scale: bgScale, opacity: bgOpacity }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(15,232,115,0.16),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_100%,rgba(15,232,115,0.1),transparent_55%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-void/40 via-void/70 to-void" />
        {/* faint court line grid for depth */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(244,241,234,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(244,241,234,0.6) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            maskImage:
              "radial-gradient(ellipse at 50% 60%, black 0%, transparent 70%)",
          }}
        />
        {ready && (
          <ParticleField className="absolute inset-0" density={0.00007} />
        )}
        <div className="bg-noise absolute inset-0" />
      </motion.div>

      {/* content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-premium relative z-10 flex flex-col items-center pt-20 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="eyebrow mb-6 justify-center"
        >
          Stagione 2026 · Prenotazioni aperte
        </motion.div>

        <h1 className="font-display text-[12vw] leading-[0.85] tracking-wide text-ivory sm:text-[10vw] lg:text-[7.5vw]">
          <RevealText
            text="GIOCA AL"
            mode="letters"
            stagger={0.02}
            delay={0.3}
            className="block"
          />
          <RevealText
            text="LIVELLO SUCCESSIVO"
            mode="letters"
            stagger={0.015}
            delay={0.75}
            className="text-gradient-padel block"
          />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-8 max-w-xl text-balance text-base text-smoke sm:text-lg"
        >
          Otto campi indoor e outdoor di ultima generazione, un&apos;academy
          d&apos;élite e una community che vive il padel 365 giorni l&apos;anno.
          Benvenuto nel miglior club d&apos;Italia.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.75, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <MagneticButton
            as="a"
            href="#prenota"
            strength={0.5}
            className="bg-padel-400 text-void shadow-glow hover:shadow-glow-lg"
          >
            Prenota Ora
          </MagneticButton>
          <MagneticButton
            as="a"
            href="#campo"
            strength={0.35}
            className="border border-ivory/20 text-ivory hover:border-padel-400/60 hover:bg-padel-400/5"
          >
            Scopri il Club
          </MagneticButton>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-smoke"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
          Scorri
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={18} className="text-padel-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
