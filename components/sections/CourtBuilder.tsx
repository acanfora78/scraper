"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";

const PadelCourt = dynamic(() => import("@/components/three/PadelCourt"), {
  ssr: false,
});

const STAGE_LABELS = [
  { at: 0.02, label: "Pavimentazione" },
  { at: 0.18, label: "Linee di gioco" },
  { at: 0.3, label: "Struttura e pali" },
  { at: 0.46, label: "Rete" },
  { at: 0.6, label: "Vetri panoramici" },
  { at: 0.76, label: "Illuminazione stadio" },
  { at: 0.94, label: "Il tuo campo, pronto" },
];

export default function CourtBuilder() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [activeLabel, setActiveLabel] = useState(STAGE_LABELS[0].label);
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    stageRef.current = v;
    let current = STAGE_LABELS[0].label;
    for (const s of STAGE_LABELS) {
      if (v >= s.at) current = s.label;
    }
    setActiveLabel(current);
  });

  useEffect(() => {
    setMounted(true);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px 600px 0px" }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerRef.current = { x: nx, y: ny };
    };

    const onOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      const nx = Math.max(-1, Math.min(1, e.gamma / 30));
      const ny = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
      pointerRef.current = { x: nx * 0.5, y: ny * 0.5 };
    };

    if (isFinePointer) {
      window.addEventListener("mousemove", onMouseMove);
    } else if (typeof DeviceOrientationEvent !== "undefined") {
      window.addEventListener("deviceorientation", onOrientation);
    }

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("deviceorientation", onOrientation);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      id="campo"
      ref={sectionRef}
      className="relative h-[340vh] w-full bg-void"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <div className="absolute inset-0">
          {mounted && inView && (
            <PadelCourt stageRef={stageRef} pointerRef={pointerRef} />
          )}
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-void/60" />

        <div className="container-premium pointer-events-none absolute inset-0 flex flex-col justify-between py-28">
          <SectionHeading
            eyebrow="Il campo si costruisce con te"
            title="Ogni dettaglio, dal vivo"
            description="Otto campi panoramici costruiti con materiali certificati FIP: pavimentazione drenante, vetri temperati 12mm, illuminazione LED 1500 lux."
            className="max-w-2xl"
          />

          <div className="flex items-end justify-between">
            <motion.div
              key={activeLabel}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="glass rounded-2xl px-6 py-4"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-padel-400">
                Fase attuale
              </span>
              <p className="font-display text-2xl text-ivory">{activeLabel}</p>
            </motion.div>

            <div className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-smoke sm:block">
              Muovi il mouse per esplorare in 3D
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
