"use client";

export default function BackgroundBlobs() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full bg-brand-500/30 blur-3xl animate-blob-slow" />
      <div className="absolute top-1/2 -right-40 h-[560px] w-[560px] rounded-full bg-cyan-400/25 blur-3xl animate-blob-med" />
      <div className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-fuchsia-500/20 blur-3xl animate-blob-slow" />
      <div className="absolute inset-0 bg-grid-light dark:bg-grid-dark [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
    </div>
  );
}
