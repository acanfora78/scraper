"use client";

import { HTMLAttributes, useRef, MouseEvent, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  tilt?: boolean;
  glow?: boolean;
}

export default function GlassCard({
  children,
  className,
  tilt = false,
  glow = true,
  ...props
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setGlowPos({ x: px * 100, y: py * 100 });
    if (tilt) {
      const rotateX = (0.5 - py) * 10;
      const rotateY = (px - 0.5) * 10;
      setStyle({
        transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02,1.02,1.02)`,
      });
    }
  };

  const onMouseLeave = () => {
    if (tilt) setStyle({ transform: "perspective(900px) rotateX(0) rotateY(0) scale3d(1,1,1)" });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ ...style, transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1)" }}
      className={cn(
        "group relative overflow-hidden rounded-3xl glass shadow-edge",
        className
      )}
      {...(props as any)}
    >
      {glow && (
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(360px circle at ${glowPos.x}% ${glowPos.y}%, rgba(15,232,115,0.16), transparent 60%)`,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
