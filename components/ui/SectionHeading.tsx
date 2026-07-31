"use client";

import RevealText from "@/components/ui/RevealText";
import { cn } from "@/lib/utils";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className
      )}
    >
      <span className="eyebrow">{eyebrow}</span>
      <RevealText
        as="h2"
        text={title}
        mode="words"
        className="font-display text-5xl leading-[0.95] tracking-wide text-ivory sm:text-6xl lg:text-7xl"
      />
      {description && (
        <p className="max-w-xl text-balance text-base leading-relaxed text-smoke sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
