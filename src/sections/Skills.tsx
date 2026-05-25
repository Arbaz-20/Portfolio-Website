"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import SkillBar from "@/components/SkillBar";
import { skillCategories } from "@/data/skills";
import { viewportOnce } from "@/lib/animations";

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Skills"
          title="A toolkit built for scale and reliability."
          description="Years of building production microservices have shaped a focused, opinionated stack."
        />

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="group relative glass rounded-3xl p-6 shadow-soft transition-shadow hover:shadow-glow"
              >
                <div
                  className={`absolute -inset-px -z-10 rounded-3xl bg-gradient-to-br ${cat.accent} opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-20`}
                />
                <div className="flex items-center gap-3">
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${cat.accent} text-white shadow-soft`}
                  >
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight">{cat.title}</h3>
                </div>

                <div className="mt-6 space-y-4">
                  {cat.skills.map((s, i) => (
                    <SkillBar
                      key={s.name}
                      name={s.name}
                      level={s.level}
                      accent={cat.accent}
                      delay={i * 0.05}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
