"use client";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] px-6 py-8 max-w-6xl mx-auto w-full">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-vivid)] opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--accent-vivid)]" />
          </span>
          <span className="font-mono text-xs text-[var(--dim)] tracking-widest">
            Operational // {new Date().getFullYear()}
          </span>
        </div>

        <p className="font-mono text-xs text-[var(--dimmer)] tracking-wider">
          Mohammed Niyas NF — Dubai, UAE
        </p>

        <p className="font-mono text-xs text-[var(--dimmer)] tracking-wider">
          Built with Next.js & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
