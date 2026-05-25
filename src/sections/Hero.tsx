"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, Github, Linkedin, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { fadeUp, stagger } from "@/lib/animations";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 section-padding"
    >
      <div className="container-narrow grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          animate="show"
          className="text-center lg:text-left"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs font-mono"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-ink-600 dark:text-ink-200">
              Available for senior engineering roles
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-6 text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.05]"
          >
            <span className="whitespace-nowrap">
              Hi, I&apos;m <span className="text-gradient">Arbaz Khan</span>
            </span>
            <br />
            <span className="block mt-2 text-ink-600 dark:text-ink-300 text-2xl sm:text-3xl lg:text-4xl font-semibold">
              Engineering Manager &amp; Lead Backend Engineer
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-ink-500 dark:text-ink-300"
          >
            {profile.shortSummary}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-4 flex items-center justify-center lg:justify-start gap-2 text-sm text-ink-500 dark:text-ink-400"
          >
            <MapPin size={14} />
            {profile.location}
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-cyan-400 px-5 py-3 text-sm font-semibold text-white shadow-glow hover:scale-[1.03] transition-transform"
            >
              View Projects
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href={profile.resumeFile}
              download
              className="inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-semibold hover:bg-white/90 dark:hover:bg-ink-800 transition-colors"
            >
              <Download size={16} />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-ink-300/40 dark:border-white/15 px-5 py-3 text-sm font-semibold hover:border-brand-500 hover:text-brand-500 transition-colors"
            >
              <Mail size={16} />
              Contact Me
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex items-center justify-center lg:justify-start gap-4 text-ink-500 dark:text-ink-300"
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-brand-500 hover:-translate-y-0.5 transition-all"
            >
              <Github size={20} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-brand-500 hover:-translate-y-0.5 transition-all"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="hover:text-brand-500 hover:-translate-y-0.5 transition-all"
            >
              <Mail size={20} />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative aspect-square"
          >
            <div className="absolute inset-0 -m-6 rounded-full bg-gradient-to-tr from-brand-500 via-fuchsia-500 to-cyan-400 blur-2xl opacity-50 animate-gradient-x" />
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-brand-500 via-fuchsia-500 to-cyan-400 p-[3px] shadow-glow">
              <div className="relative h-full w-full overflow-hidden rounded-full bg-ink-950">
                <Image
                  src={profile.photo}
                  alt={`${profile.name} portrait`}
                  fill
                  priority
                  sizes="(min-width:1024px) 28rem, 80vw"
                  className="object-cover"
                />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="absolute -bottom-4 -left-4 glass rounded-2xl px-4 py-3 shadow-soft"
            >
              <p className="text-[11px] font-mono uppercase tracking-widest text-ink-500 dark:text-ink-400">
                Years experience
              </p>
              <p className="text-2xl font-bold text-gradient">4+</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.5 }}
              className="absolute -top-4 -right-4 glass rounded-2xl px-4 py-3 shadow-soft"
            >
              <p className="text-[11px] font-mono uppercase tracking-widest text-ink-500 dark:text-ink-400">
                Team led
              </p>
              <p className="text-2xl font-bold text-gradient">30+</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-ink-500 dark:text-ink-400"
        aria-hidden
      >
        <span className="text-[10px] font-mono uppercase tracking-widest">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="h-6 w-px bg-gradient-to-b from-brand-500 to-transparent"
        />
      </motion.div>
    </section>
  );
}
