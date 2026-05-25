"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/profile";
import { techCloud } from "@/data/skills";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="About"
          title="A backend leader who ships systems and people."
          description="From microservices and message queues to mentoring and roadmaps, I work the full stack of engineering leadership."
        />

        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid lg:grid-cols-5 gap-8"
        >
          <motion.div
            variants={fadeUp}
            className="lg:col-span-3 glass rounded-3xl p-8 shadow-soft"
          >
            <p className="text-base sm:text-lg leading-relaxed text-ink-700 dark:text-ink-200">
              {profile.summary}
            </p>

            <div className="mt-8">
              <p className="text-xs font-mono uppercase tracking-widest text-ink-500 dark:text-ink-400 mb-3">
                Tech I work with
              </p>
              <div className="flex flex-wrap gap-2">
                {techCloud.map((t, i) => (
                  <motion.span
                    key={t}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={viewportOnce}
                    transition={{ delay: i * 0.03, duration: 0.3 }}
                    whileHover={{ scale: 1.08, y: -2 }}
                    className="rounded-full border border-brand-500/30 bg-brand-500/5 px-3 py-1 text-xs font-mono text-brand-600 dark:text-brand-300 transition-colors hover:bg-brand-500 hover:text-white"
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="lg:col-span-2 grid grid-cols-2 gap-4">
            {profile.highlights.map((h, i) => (
              <motion.div
                key={h.label}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="glass rounded-2xl p-5 shadow-soft transition-shadow hover:shadow-glow"
              >
                <p className="text-3xl sm:text-4xl font-bold text-gradient">{h.value}</p>
                <p className="mt-1 text-xs sm:text-sm text-ink-500 dark:text-ink-300">
                  {h.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
