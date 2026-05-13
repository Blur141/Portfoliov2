"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const responsibilities = [
  "Administer enterprise Oracle Linux and Ubuntu server environments, ensuring high availability and security compliance across multi-client infrastructures.",
  "Develop Bash and Ansible automation scripts to streamline operational workflows and reduce manual intervention.",
  "Manage virtualisation platforms including OLVM and ILOM for server lifecycle management.",
  "Handle SOC/NOC incident response proactively, maintaining consistent SLA adherence for critical systems.",
  "Implement server hardening measures and enforce security compliance across managed environments.",
  "Coordinate ITSM change management processes for infrastructure changes and deployments.",
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
      ref={ref}
      className="py-24 px-6 max-w-6xl mx-auto w-full"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <p className="font-mono text-xs text-[var(--accent)] tracking-widest uppercase mb-3">
          05 / Experience
        </p>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
          Where I&apos;ve
          <br />
          <span className="text-[var(--muted)]">Been Operating</span>
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="relative"
      >
        {/* Timeline line */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-[var(--border)]" />

        <div className="pl-8">
          {/* Company header */}
          <div className="mb-8">
            <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-[var(--accent)] -translate-x-0.5" />
            <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
              <div>
                <h3 className="text-xl font-bold text-[var(--foreground)]">
                  Gerab System Solutions LLC
                </h3>
                <p className="font-mono text-xs text-[var(--dim)] tracking-widest uppercase mt-1">
                  Leading Digital Solutions Provider — Dubai, UAE
                </p>
              </div>
              <span className="font-mono text-sm text-[var(--accent)] border border-[var(--accent-20)] px-3 py-1 bg-[var(--accent-05)] shrink-0">
                2024 — Present
              </span>
            </div>

            <div className="flex flex-wrap gap-4 mt-4">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-[var(--dim)] uppercase tracking-wider">
                  Role
                </span>
                <span className="font-mono text-xs text-[var(--muted)]">
                  Linux Engineer
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-[var(--dim)] uppercase tracking-wider">
                  Industry
                </span>
                <span className="font-mono text-xs text-[var(--muted)]">
                  IT Solutions
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-[var(--dim)] uppercase tracking-wider">
                  Web
                </span>
                <a
                  href="https://www.gerabsys.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-[var(--accent)] hover:underline"
                >
                  gerabsys.com ↗
                </a>
              </div>
            </div>
          </div>

          {/* Responsibilities */}
          <div className="space-y-3">
            {responsibilities.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                className="flex items-start gap-3 group"
              >
                <span className="mt-2 flex-shrink-0 w-1 h-1 rounded-full bg-[var(--accent)] opacity-50 group-hover:opacity-100 transition-opacity" />
                <p className="text-[var(--muted)] text-sm leading-relaxed group-hover:text-[var(--foreground)] transition-colors">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Company description */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-8 p-4 border border-[var(--border)] bg-[var(--surface)]"
          >
            <p className="text-[var(--dim)] text-xs leading-relaxed font-mono">
              Gerab System Solutions LLC is a leading digital solutions provider
              in the UAE, specializing in innovative IT solutions and business
              transformation services. The company helps organizations solve
              complex challenges through cost-effective technological strategies,
              focusing on customization to meet unique business needs.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
