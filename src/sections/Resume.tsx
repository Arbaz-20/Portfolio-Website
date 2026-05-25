"use client";

import { motion } from "framer-motion";
import { Download, ExternalLink, FileText } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/profile";
import { viewportOnce } from "@/lib/animations";

export default function Resume() {
  return (
    <section id="resume" className="section-padding">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Resume"
          title="The whole story, on one page."
          description="Preview my CV below or grab the PDF to take with you."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
          className="mt-12 grid lg:grid-cols-[1fr_2fr] gap-6"
        >
          <div className="glass rounded-3xl p-6 shadow-soft flex flex-col justify-between">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-cyan-400 text-white shadow-glow">
                <FileText size={22} />
              </div>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight">
                {profile.shortName}&apos;s Resume
              </h3>
              <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">
                4+ years of backend leadership, microservices, and team building — distilled into a single PDF.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={profile.resumeFile}
                download
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-cyan-400 px-5 py-3 text-sm font-semibold text-white shadow-glow hover:scale-[1.02] transition-transform"
              >
                <Download size={16} />
                Download PDF
              </a>
              <a
                href={profile.resumeFile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-300/40 dark:border-white/15 px-5 py-3 text-sm font-semibold hover:border-brand-500 hover:text-brand-500 transition-colors"
              >
                <ExternalLink size={16} />
                Open in new tab
              </a>
            </div>
          </div>

          <motion.div
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="glass rounded-3xl p-2 shadow-soft overflow-hidden"
          >
            <object
              data={`${profile.resumeFile}#toolbar=0&navpanes=0`}
              type="application/pdf"
              className="w-full h-[640px] rounded-2xl bg-white"
              aria-label={`${profile.name} resume PDF preview`}
            >
              <div className="flex h-[640px] flex-col items-center justify-center gap-4 p-8 text-center">
                <p className="text-sm text-ink-500 dark:text-ink-300">
                  PDF preview isn&apos;t supported in this browser.
                </p>
                <a
                  href={profile.resumeFile}
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white"
                >
                  <Download size={14} /> Download instead
                </a>
              </div>
            </object>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
