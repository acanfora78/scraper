"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Il Club", href: "#club" },
  { label: "Campo 3D", href: "#campo" },
  { label: "Academy", href: "#academy" },
  { label: "Tornei", href: "#tornei" },
  { label: "Community", href: "#community" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-premium",
          scrolled ? "py-3" : "py-6"
        )}
      >
        <div className="container-premium">
          <div
            className={cn(
              "flex items-center justify-between rounded-full px-5 py-3 transition-all duration-500",
              scrolled ? "glass-strong shadow-glow-sm" : "bg-transparent"
            )}
          >
            <Link href="/" data-cursor-hover className="flex items-center gap-2">
              <span className="font-display text-2xl tracking-wide text-ivory">
                VLC<span className="text-padel-400">·</span>PADEL
              </span>
            </Link>

            <nav className="hidden items-center gap-8 lg:flex">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-cursor-hover
                  className="relative text-xs font-medium uppercase tracking-[0.2em] text-smoke transition-colors duration-300 hover:text-ivory"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="hidden lg:block">
              <MagneticButton
                className="bg-padel-400 text-void shadow-glow-sm hover:shadow-glow"
                strength={0.5}
              >
                Prenota Ora
              </MagneticButton>
            </div>

            <button
              onClick={() => setOpen(true)}
              className="text-ivory lg:hidden"
              aria-label="Apri menu"
              data-cursor-hover
            >
              <Menu size={26} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col bg-void/98 backdrop-blur-2xl lg:hidden"
          >
            <div className="container-premium flex items-center justify-between py-6">
              <span className="font-display text-2xl text-ivory">VLC·PADEL</span>
              <button onClick={() => setOpen(false)} className="text-ivory" aria-label="Chiudi menu">
                <X size={28} />
              </button>
            </div>
            <nav className="flex flex-1 flex-col items-start justify-center gap-2 px-8">
              {LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-5xl text-ivory/90 transition-colors hover:text-padel-400"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="mt-8"
              >
                <MagneticButton className="bg-padel-400 text-void">
                  Prenota Ora
                </MagneticButton>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
