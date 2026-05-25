"use client";

import SectionHeading from "@/components/SectionHeading";
import TimelineItem from "@/components/TimelineItem";
import { experience } from "@/data/experience";
import { motion } from "framer-motion";

export default function Education() {
  const academic = experience.filter(
    (e) => e.kind === "education" || e.kind === "certification",
  );

  return (
    <section id="education" className="section-padding">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Education"
          title="Study & certifications."
          description="The academic foundation and frameworks behind how I think and lead."
        />

        <div className="relative mt-14 max-w-3xl mx-auto">
          <motion.span
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{ transformOrigin: "top" }}
            className="absolute left-[18px] sm:left-[22px] top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400 via-teal-500/50 to-transparent"
          />
          <div className="space-y-8">
            {academic.map((e, i) => (
              <TimelineItem key={`${e.role}-${e.org}-${i}`} entry={e} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
