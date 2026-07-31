"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram, MapPin, Phone, Mail, ArrowUp } from "lucide-react";
import RevealText from "@/components/ui/RevealText";
import MagneticButton from "@/components/ui/MagneticButton";
import { useLenis } from "@/components/SmoothScrollProvider";

function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let stars: { x: number; y: number; r: number; tw: number; phase: number }[] = [];
    let width = 0;
    let height = 0;
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: 140 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.3,
        tw: 0.5 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        const alpha = 0.3 + 0.5 * Math.abs(Math.sin(t * 0.0005 * s.tw + s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244,241,234,${alpha})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />;
}

export default function Footer() {
  const lenis = useLenis();

  const scrollToTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full overflow-hidden bg-void pt-32">
      <Starfield />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(15,232,115,0.14),transparent_60%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-padel-950/40 to-transparent" />

      <div className="container-premium relative z-10 flex flex-col items-center pb-16 text-center">
        <span className="eyebrow justify-center">Pronto a giocare?</span>
        <RevealText
          as="h2"
          text="Il tuo prossimo match ti aspetta"
          mode="words"
          className="mt-6 font-display text-5xl leading-[0.95] text-ivory sm:text-7xl lg:text-8xl"
        />
        <div className="mt-10">
          <MagneticButton
            as="a"
            href="#prenota"
            strength={0.5}
            className="bg-padel-400 text-void shadow-glow hover:shadow-glow-lg"
          >
            Prenota il tuo campo
          </MagneticButton>
        </div>

        <div className="mt-24 grid w-full grid-cols-1 gap-10 border-t border-ivory/10 pt-14 text-left sm:grid-cols-3">
          <div>
            <span className="font-display text-2xl text-ivory">VLC·PADEL</span>
            <p className="mt-3 max-w-xs text-sm text-smoke">
              Il miglior club di padel d&apos;Italia. Campi premium, academy
              d&apos;élite, community sempre in gioco.
            </p>
          </div>

          <div className="flex flex-col gap-3 text-sm text-smoke">
            <a href="tel:+390111234567" data-cursor-hover className="flex items-center gap-2 transition-colors hover:text-padel-400">
              <Phone size={14} /> +39 011 123 4567
            </a>
            <a href="mailto:info@vlcpadelclub.it" data-cursor-hover className="flex items-center gap-2 transition-colors hover:text-padel-400">
              <Mail size={14} /> info@vlcpadelclub.it
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={14} /> Via dello Sport 24, Torino
            </span>
          </div>

          <div className="flex flex-col gap-3 text-sm text-smoke sm:items-end">
            <a href="https://instagram.com" data-cursor-hover className="flex items-center gap-2 transition-colors hover:text-padel-400">
              <Instagram size={14} /> Instagram
            </a>
            <Link href="/dashboard" data-cursor-hover className="transition-colors hover:text-padel-400">
              Area Riservata
            </Link>
            <button
              onClick={scrollToTop}
              data-cursor-hover
              className="flex items-center gap-2 transition-colors hover:text-padel-400"
            >
              Torna su <ArrowUp size={14} />
            </button>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-14 text-[11px] uppercase tracking-[0.3em] text-smoke/60"
        >
          © {new Date().getFullYear()} VLC Padel Club — Tutti i diritti riservati
        </motion.p>
      </div>
    </footer>
  );
}
