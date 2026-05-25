"use client";

import { motion } from "framer-motion";
import { viewportOnce } from "@/lib/animations";

interface Props {
  name: string;
  level: number;
  /** Unused — kept for API compatibility. Bars use the site's brand gradient. */
  accent?: string;
  delay?: number;
}

export default function SkillBar({ name, level, delay = 0 }: Props) {
  return (
    <div>
      <div className="flex items-baseline justify-between text-sm mb-2">
        <span className="font-medium text-ink-800 dark:text-ink-100">{name}</span>
        <span className="font-mono text-xs text-ink-500 dark:text-ink-300">
          {level}%
        </span>
      </div>
      <div className="relative h-2.5 w-full rounded-full bg-black/10 dark:bg-white/[0.08] overflow-hidden ring-1 ring-inset ring-black/5 dark:ring-white/5">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand-500 via-fuchsia-500 to-cyan-400 shadow-[0_0_10px_rgba(122,77,255,0.55)]"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={viewportOnce}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay }}
        >
          <span className="absolute inset-0 rounded-full bg-gradient-to-b from-white/25 to-transparent" />
          <span className="absolute inset-y-0 right-0 w-6 rounded-full bg-white/60 blur-md opacity-70" />
        </motion.div>
      </div>
    </div>
  );
}
