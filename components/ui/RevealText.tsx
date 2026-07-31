"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RevealTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  mode?: "letters" | "words";
  delay?: number;
  stagger?: number;
  once?: boolean;
}

export default function RevealText({
  text,
  as = "span",
  className,
  mode = "words",
  delay = 0,
  stagger = 0.03,
  once = true,
}: RevealTextProps) {
  const Comp = motion[as] as typeof motion.span;
  const words = text.split(" ");

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  const child = {
    hidden: { y: "110%", opacity: 0, rotateZ: 4 },
    visible: {
      y: "0%",
      opacity: 1,
      rotateZ: 0,
      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <Comp
      className={cn("inline-block", className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-10%" }}
      variants={container}
      aria-label={text}
    >
      {mode === "letters"
        ? words.map((word, wi) => (
            <span
              key={wi}
              className="inline-block whitespace-nowrap"
              style={{ marginRight: wi < words.length - 1 ? "0.28em" : 0 }}
            >
              {Array.from(word).map((letter, li) => (
                <span
                  key={li}
                  className="inline-block overflow-hidden"
                  style={{ verticalAlign: "top" }}
                >
                  <motion.span className="inline-block" variants={child}>
                    {letter}
                  </motion.span>
                </span>
              ))}
            </span>
          ))
        : words.map((word, i) => (
            <span
              key={i}
              className="inline-block overflow-hidden"
              style={{
                verticalAlign: "top",
                marginRight: i < words.length - 1 ? "0.28em" : 0,
              }}
            >
              <motion.span className="inline-block" variants={child}>
                {word}
              </motion.span>
            </span>
          ))}
    </Comp>
  );
}
