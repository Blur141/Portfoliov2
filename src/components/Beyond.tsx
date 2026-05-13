"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const items = [
  {
    symbol: "◈",
    title: "Gaming",
    description:
      "Strategy and FPS titles — the same pattern recognition that catches network anomalies in ORION applies here.",
    tags: ["Strategy", "FPS", "Problem Solving"],
  },
  {
    symbol: "▶",
    title: "Movies & Series",
    description:
      "Sci-fi, thrillers, and tech dramas. Good storytelling is good storytelling — whether it's a plot twist or a threat vector.",
    tags: ["Sci-Fi", "Thrillers", "Tech Dramas"],
  },
  {
    symbol: "♫",
    title: "Music",
    description:
      "Always something playing in the background — a constant while debugging configs or writing automation scripts.",
    tags: ["Always On", "Focus Fuel"],
  },
  {
    symbol: "◻",
    title: "Gym",
    description:
      "Consistency over intensity. The same principle behind keeping SLAs green applies to showing up every session.",
    tags: ["Discipline", "Consistency"],
  },
];

export default function Beyond() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 px-6 max-w-6xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <p className="font-mono text-xs text-[var(--accent)] tracking-widest uppercase mb-3">
          07 / Beyond the Terminal
        </p>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
          When I&apos;m Off
          <br />
          <span className="text-[var(--muted)]">the Clock</span>
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--border)]">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 + i * 0.12 }}
            className="group bg-[var(--background)] hover:bg-[var(--surface)] transition-colors duration-300 p-8 flex flex-col gap-6"
          >
            {/* Symbol */}
            <span className="font-mono text-4xl text-[var(--elevated)] group-hover:text-[var(--accent)] transition-colors duration-500">
              {item.symbol}
            </span>

            <div className="flex flex-col gap-3 flex-1">
              <h3 className="text-xl font-bold text-[var(--foreground)] tracking-tight">
                {item.title}
              </h3>
              <p className="text-[var(--dim)] text-sm leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] px-2 py-0.5 border border-[var(--border)] text-[var(--dimmer)] group-hover:border-[var(--border-hover)] group-hover:text-[var(--dim)] transition-all tracking-wide"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
