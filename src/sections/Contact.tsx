"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Github,
  Clock,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/profile";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";

const primary = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    accent: "from-brand-500 via-fuchsia-500 to-pink-500",
    cta: "Send an email",
    description:
      "Best for project enquiries, opportunities, or anything that needs a thoughtful reply.",
  },
  {
    label: "LinkedIn",
    value: "Arbaz Ayub Khan",
    href: profile.linkedin,
    icon: Linkedin,
    accent: "from-cyan-500 via-blue-500 to-indigo-500",
    cta: "Connect on LinkedIn",
    description:
      "For quick intros, recruiter conversations, or to follow along with what I'm building.",
  },
] as const;

const secondary = [
  {
    label: "Response time",
    value: "Within 24 hours",
    icon: Clock,
  },
  {
    label: "GitHub",
    value: "@Arbaz-20",
    href: profile.github,
    icon: Github,
  },
  {
    label: "Based in",
    value: profile.location,
    icon: MapPin,
  },
] as const;

export default function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Contact"
          title="Let's talk."
          description="Drop me a line on email or LinkedIn — I read every message and reply within a day."
        />

        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid md:grid-cols-2 gap-6"
        >
          {primary.map((item) => {
            const Icon = item.icon;
            const isExternal = item.href.startsWith("http");
            return (
              <motion.a
                key={item.label}
                variants={fadeUp}
                href={item.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 240, damping: 18 }}
                className="group relative overflow-hidden rounded-3xl glass p-7 sm:p-8 shadow-soft transition-shadow hover:shadow-glow"
              >
                <span
                  className={`absolute -inset-px -z-10 rounded-3xl bg-gradient-to-br ${item.accent} opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-30`}
                />
                <span
                  className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${item.accent} opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40`}
                />

                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} text-white shadow-glow`}
                  >
                    <Icon size={24} />
                  </div>
                  <ArrowUpRight
                    size={22}
                    className="text-ink-400 transition-all duration-300 group-hover:text-brand-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>

                <p className="mt-6 text-xs font-mono uppercase tracking-widest text-ink-500 dark:text-ink-400">
                  {item.label}
                </p>
                <p className="mt-1 text-lg sm:text-xl font-semibold tracking-tight break-all">
                  {item.value}
                </p>
                <p className="mt-3 text-sm text-ink-500 dark:text-ink-300">
                  {item.description}
                </p>

                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-500">
                  {item.cta}
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </motion.a>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-6 glass rounded-3xl p-5 sm:p-6 shadow-soft grid sm:grid-cols-3 gap-3"
        >
          {secondary.map((item) => {
            const Icon = item.icon;
            const isLink = "href" in item && item.href;
            const isExternal = isLink && item.href.startsWith("http");
            const Content = (
              <span className="flex items-center gap-3 rounded-2xl border border-transparent px-3 py-2.5 transition-colors hover:border-brand-500/30 hover:bg-brand-500/5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-cyan-400 text-white">
                  <Icon size={16} />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-[11px] font-mono uppercase tracking-widest text-ink-500 dark:text-ink-400">
                    {item.label}
                  </span>
                  <span className="block font-medium text-ink-800 dark:text-ink-100 truncate">
                    {item.value}
                  </span>
                </span>
              </span>
            );
            return isLink ? (
              <a
                key={item.label}
                href={item.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
              >
                {Content}
              </a>
            ) : (
              <div key={item.label}>{Content}</div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
