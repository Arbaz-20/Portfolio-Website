import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-24 border-t border-black/5 dark:border-white/10">
      <div className="container-narrow py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-cyan-400 text-white font-bold shadow-glow">
              A
            </span>
            <div className="text-sm">
              <p className="font-semibold">{profile.name}</p>
              <p className="text-ink-500 dark:text-ink-300">{profile.title}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <SocialIcon href={profile.github} label="GitHub">
              <Github size={18} />
            </SocialIcon>
            <SocialIcon href={profile.linkedin} label="LinkedIn">
              <Linkedin size={18} />
            </SocialIcon>
            <SocialIcon href={`mailto:${profile.email}`} label="Email">
              <Mail size={18} />
            </SocialIcon>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-ink-500 dark:text-ink-400">
          <p>© {year} {profile.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full glass text-ink-600 dark:text-ink-200 hover:text-white hover:bg-brand-500 hover:scale-110 hover:shadow-glow transition-all"
    >
      {children}
    </a>
  );
}
