"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const roles = [
  "Linux Engineer",
  "Vibe Coder",
  "Cybersecurity Enthusiast",
];

function TypingText({ texts }: { texts: string[] }) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[index];
    let timeout: NodeJS.Timeout;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % texts.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, index, texts]);

  return (
    <span>
      {displayed}
      <span className="text-[var(--accent)] animate-pulse">_</span>
    </span>
  );
}

export default function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 pt-24 pb-12 max-w-6xl mx-auto w-full">
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(var(--accent) 1px, transparent 1px), linear-gradient(90deg, var(--accent) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Status badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="flex items-center gap-2 mb-10"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-vivid)] opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-vivid)]" />
        </span>
        <span className="font-mono text-xs text-[var(--muted)] tracking-widest uppercase">
          Available for Opportunities — Dubai, UAE
        </span>
      </motion.div>

      {/* Main heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mb-4"
      >
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none">
          Mohammed
        </h1>
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none text-[var(--muted)]">
          Niyas NF
        </h1>
      </motion.div>

      {/* Typing subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="font-mono text-lg sm:text-xl md:text-2xl mt-6 mb-2 min-h-[2rem]"
      >
        <TypingText texts={roles} />
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="text-[var(--muted)] text-base sm:text-lg max-w-xl mt-2 mb-10 leading-relaxed"
      >
        Based in Dubai, UAE — securing and automating enterprise Linux
        infrastructure while actively transitioning into cybersecurity.
      </motion.p>

      {/* CTA buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="flex flex-wrap gap-4"
      >
        <button
          onClick={() => handleScroll("#projects")}
          className="group relative px-6 py-3 bg-[var(--accent-vivid)] text-[var(--accent-on-vivid)] font-mono text-sm font-semibold tracking-wider uppercase overflow-hidden transition-all duration-200 hover:bg-[var(--accent-vivid-hover)]"
        >
          View Projects
        </button>
        <button
          onClick={() => handleScroll("#about")}
          className="px-6 py-3 border border-[var(--border-hover)] text-[var(--muted)] font-mono text-sm tracking-wider uppercase hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-200"
        >
          About Me
        </button>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-10 left-6 flex items-center gap-3"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-[var(--accent)] to-transparent"
        />
        <span className="font-mono text-xs text-[var(--dim)] tracking-widest uppercase -rotate-90 origin-left ml-2">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
