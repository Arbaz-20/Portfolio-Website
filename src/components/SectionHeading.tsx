"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";

interface Props {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: Props) {
  return (
    <motion.div
      variants={stagger()}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={
        align === "center"
          ? "max-w-2xl mx-auto text-center"
          : "max-w-2xl"
      }
    >
      <motion.p
        variants={fadeUp}
        className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-xs font-mono uppercase tracking-widest text-brand-600 dark:text-brand-300"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse" />
        {eyebrow}
      </motion.p>
      <motion.h2
        variants={fadeUp}
        className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeUp}
          className="mt-4 text-base sm:text-lg text-ink-500 dark:text-ink-300"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
