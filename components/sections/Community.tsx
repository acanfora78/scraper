"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram, PlayCircle } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";

const POSTS = [
  {
    src: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=600&auto=format&fit=crop",
    kind: "photo",
    variant: { opacity: [0, 1], y: [50, 0], scale: [0.9, 1] },
  },
  {
    src: "https://images.unsplash.com/photo-1622163642998-1ea32b0bbc67?q=80&w=600&auto=format&fit=crop",
    kind: "video",
    variant: { opacity: [0, 1], y: [0, 0], scale: [1.15, 1] },
  },
  {
    src: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?q=80&w=600&auto=format&fit=crop",
    kind: "photo",
    variant: { opacity: [0, 1], x: [-40, 0] },
  },
  {
    src: "https://images.unsplash.com/photo-1595435742656-5272d0b3fa82?q=80&w=600&auto=format&fit=crop",
    kind: "photo",
    variant: { opacity: [0, 1], y: [60, 0] },
  },
  {
    src: "https://images.unsplash.com/photo-1519861531473-9200262188bf?q=80&w=600&auto=format&fit=crop",
    kind: "video",
    variant: { opacity: [0, 1], x: [40, 0] },
  },
  {
    src: "https://images.unsplash.com/photo-1560012057-4372e14c5085?q=80&w=600&auto=format&fit=crop",
    kind: "photo",
    variant: { opacity: [0, 1], scale: [0.85, 1] },
  },
];

export default function Community() {
  return (
    <section id="community" className="relative w-full bg-void py-32">
      <div className="container-premium">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Community"
            title="Vivi il club anche fuori dal campo"
            description="Segui i nostri contenuti, i momenti dei tornei e le storie della community VLC."
          />
          <MagneticButton
            as="a"
            href="https://instagram.com"
            strength={0.3}
            className="border border-ivory/15 text-ivory hover:border-padel-400/60"
          >
            <Instagram size={16} /> @vlcpadelclub
          </MagneticButton>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {POSTS.map((post, i) => {
            const variant = post.variant as unknown as Record<string, [number, number]>;
            const initial: Record<string, number> = {};
            const animate: Record<string, number> = {};
            Object.entries(variant).forEach(([k, [from, to]]) => {
              initial[k] = from;
              animate[k] = to;
            });
            return (
              <motion.div
                key={i}
                initial={initial}
                whileInView={animate}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group relative aspect-square overflow-hidden rounded-2xl"
                data-cursor-hover
              >
                <Image
                  src={post.src}
                  alt="Contenuto community VLC Padel Club"
                  fill
                  sizes="(min-width: 1024px) 16vw, 45vw"
                  className="object-cover transition-transform duration-700 ease-premium group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-void/0 transition-colors duration-300 group-hover:bg-void/30" />
                {post.kind === "video" && (
                  <PlayCircle
                    size={28}
                    className="absolute inset-0 m-auto text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
