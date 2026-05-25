"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import type { MouseEvent } from "react";

interface Props {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: Props) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 20 });
  const sy = useSpring(y, { stiffness: 200, damping: 20 });
  const rotateX = useTransform(sy, [-50, 50], [8, -8]);
  const rotateY = useTransform(sx, [-50, 50], [-8, 8]);

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.article
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative h-full overflow-hidden rounded-3xl glass shadow-soft"
    >
      <div
        className={`absolute -inset-px -z-10 rounded-3xl bg-gradient-to-br ${project.accent} opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-30`}
      />

      <div className={`relative aspect-[16/9] overflow-hidden bg-gradient-to-br ${project.accent}`}>
        <div className="absolute inset-0 bg-grid-dark [background-size:24px_24px] opacity-30" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-5xl font-bold text-white/90 drop-shadow-lg tracking-tight">
            {project.title
              .split(" ")
              .slice(0, 2)
              .map((w) => w[0])
              .join("")}
          </span>
        </div>
        <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-mono text-white backdrop-blur">
          {project.period}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold tracking-tight flex items-center gap-2">
          {project.title}
          <ArrowUpRight
            size={18}
            className="opacity-0 -translate-x-1 translate-y-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 text-brand-500"
          />
        </h3>
        <p className="mt-2 text-sm text-ink-600 dark:text-ink-300">
          {project.description}
        </p>

        <ul className="mt-4 space-y-1.5 text-sm text-ink-600 dark:text-ink-300">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2">
              <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-brand-500" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-black/10 dark:border-white/15 px-2.5 py-0.5 text-[11px] font-mono text-ink-600 dark:text-ink-300"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-700 dark:text-ink-200 hover:text-brand-500"
            >
              <Github size={16} /> Code
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-700 dark:text-ink-200 hover:text-brand-500"
            >
              <ExternalLink size={16} /> Live
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
