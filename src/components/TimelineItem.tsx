"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award } from "lucide-react";
import type { TimelineEntry } from "@/data/experience";

const iconFor = {
  work: Briefcase,
  education: GraduationCap,
  certification: Award,
};

interface Props {
  entry: TimelineEntry;
  index: number;
}

export default function TimelineItem({ entry, index }: Props) {
  const Icon = iconFor[entry.kind];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="relative pl-12 sm:pl-16"
    >
      <span className="absolute left-0 top-0 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-cyan-400 text-white shadow-glow ring-4 ring-white dark:ring-ink-950">
        <Icon size={16} />
      </span>

      <div className="glass rounded-2xl p-5 shadow-soft transition hover:shadow-glow">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
          <h3 className="text-lg font-semibold tracking-tight">
            {entry.role}
            <span className="text-brand-500"> · </span>
            <span className="text-ink-600 dark:text-ink-300">{entry.org}</span>
          </h3>
          <span className="font-mono text-xs uppercase tracking-wider text-ink-500 dark:text-ink-400">
            {entry.period}
          </span>
        </div>
        {entry.location && (
          <p className="mt-0.5 text-xs text-ink-500 dark:text-ink-400">
            {entry.location}
          </p>
        )}
        <ul className="mt-3 space-y-1.5 text-sm text-ink-600 dark:text-ink-300">
          {entry.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-brand-500" />
              {b}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
