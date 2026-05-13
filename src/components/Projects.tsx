"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const orionFeatures = [
  "Wireshark-grade live packet capture via Scapy",
  "Stateful rule-based detection engine",
  "9 distinct attack vectors covered",
  "React dashboard with real-time WebSocket streaming",
  "Sub-100ms threat alert latency",
  "FastAPI backend with REST API endpoints",
  "ARP spoofing, SYN flood, DNS poisoning detection",
  "MSc Information Security capstone project",
];

const orionStack = ["Python", "Scapy", "FastAPI", "React", "WebSocket", "REST API", "Docker", "Git"];

const otherProjects = [
  {
    title: "Personal Portfolio v1",
    description:
      "First iteration of my personal portfolio — fully responsive across all screen sizes, dark/light mode, animated sections, and static generation via Next.js 14.",
    tags: ["Next.js 14", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    type: "Web",
    href: "https://github.com/Blur141/Portfolio",
  },
  {
    title: "Oracle Linux Health Check",
    description:
      "Open-source Bash script for rapid Oracle Linux system health assessment — CPU, memory, disk, services, Chrony, multipath, and hardware info. Zero dependencies beyond standard Linux utilities.",
    tags: ["Bash", "Oracle Linux", "System Administration"],
    type: "Tooling",
    href: "https://github.com/Blur141/oracle-linux-healthcheck",
  },
  {
    title: "OLVM Resource Management",
    description:
      "Comprehensive SOP for safely managing VM CPU and memory resources in Oracle Linux Virtualization Manager — pre-shutdown checks, step-by-step configuration, and post-change verification.",
    tags: ["OLVM", "oVirt", "Virtualization", "Technical Writing"],
    type: "Documentation",
    href: "https://github.com/Blur141/olvm-vm-resource-management",
  },
  {
    title: "OLVM Certificate Renewal Guide",
    description:
      "Step-by-step guide for checking, backing up, and renewing certificates in an OLVM environment — covering engine certs, KVM host certs, backup procedures, and service verification.",
    tags: ["OLVM", "PKI", "Linux", "OpenSSL"],
    type: "Documentation",
    href: "https://github.com/Blur141/olvm-cert-renewal-guide",
  },
];

const typeColor: Record<string, string> = {
  Web: "text-[var(--accent)] border-[var(--accent-20)] bg-[var(--accent-05)]",
  Tooling: "text-blue-400 border-blue-400/20 bg-blue-400/5",
  Documentation: "text-orange-400 border-orange-400/20 bg-orange-400/5",
};

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" ref={ref} className="py-24 px-6 max-w-6xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <p className="font-mono text-xs text-[var(--accent)] tracking-widest uppercase mb-3">
          06 / Projects
        </p>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
          Things I&apos;ve
          <br />
          <span className="text-[var(--muted)]">Built</span>
        </h2>
      </motion.div>

      {/* ── ORION IDS — Featured ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="group border border-[var(--border)] hover:border-[var(--border-hover)] transition-colors duration-300 bg-[var(--surface)] hover:bg-[var(--surface)] mb-4"
      >
        {/* Terminal title bar — always dark (it's a terminal) */}
        <div className="flex items-center gap-2 px-6 py-3 border-b border-[#1a1a1a] bg-[#111]">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="font-mono text-xs text-[#555] ml-2 tracking-wider">
            orion-ids / main
          </span>
          <span className="ml-auto font-mono text-xs text-[var(--accent)] border border-[var(--accent-20)] px-2 py-0.5 bg-[var(--accent-05)]">
            Featured
          </span>
        </div>

        <div className="p-8">
          <div className="grid md:grid-cols-2 gap-10">
            {/* Info */}
            <div>
              <div className="mb-6">
                <h3 className="text-3xl font-bold text-[var(--foreground)] mb-1 tracking-tight">
                  ORION <span className="text-[var(--accent)]">IDS</span>
                </h3>
                <p className="font-mono text-xs text-[var(--dim)] tracking-widest uppercase">
                  Network Intrusion Detection System
                </p>
              </div>

              <p className="text-[var(--muted)] text-sm leading-relaxed mb-6">
                A production-grade, full-stack Network Intrusion Detection System
                built as my MSc capstone. Delivers enterprise-level threat
                visibility with real-time packet analysis, stateful detection,
                and a live dashboard — all from scratch.
              </p>

              <div className="space-y-2 mb-8">
                {orionFeatures.map((feat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + i * 0.06 }}
                    className="flex items-center gap-2.5"
                  >
                    <span className="text-[var(--accent)] text-xs font-mono">›</span>
                    <span className="text-[var(--muted)] text-xs">{feat}</span>
                  </motion.div>
                ))}
              </div>

              <a
                href="https://github.com/Blur141"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)] border border-[var(--accent-30)] hover:border-[var(--accent)] px-4 py-2 transition-colors"
              >
                View on GitHub ↗
              </a>
            </div>

            {/* Terminal mockup — always dark */}
            <div className="flex items-center">
              <div className="w-full font-mono text-xs bg-[#090909] border border-[#1a1a1a] p-6 space-y-1.5">
                <p className="text-[#555]"># ORION IDS — Live Capture</p>
                <p className="text-[#00ff88]">$ sudo python3 orion.py --interface eth0</p>
                <p className="text-[#a3a3a3]">[*] Initialising packet capture engine...</p>
                <p className="text-[#a3a3a3]">[*] Loading detection ruleset (9 vectors)</p>
                <p className="text-[#a3a3a3]">[*] WebSocket server ready on :8765</p>
                <p className="text-[#a3a3a3]">[*] Dashboard: http://localhost:3000</p>
                <p className="text-[#555]">——————————————————————————</p>
                <p className="text-[#e5e5e5]">[+] Capture started on eth0</p>
                <p className="text-yellow-500">[!] ALERT: ARP Spoofing detected</p>
                <p className="text-yellow-500 ml-4">src=192.168.1.105 → target=192.168.1.1</p>
                <p className="text-red-400">[!!] CRITICAL: SYN Flood in progress</p>
                <p className="text-red-400 ml-4">pps=8421 threshold=1000</p>
                <p className="text-[#00ff88]">[*] Alert dispatched → WebSocket (87ms)</p>
                <p className="text-[#555] animate-pulse">█</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stack */}
        <div className="px-8 pb-6 flex flex-wrap gap-2">
          {orionStack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-xs px-2.5 py-1 border border-[var(--border)] text-[var(--dim)] group-hover:border-[var(--border-hover)] group-hover:text-[var(--muted)] transition-all duration-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>

      {/* ── Other Projects Grid ── */}
      <div className="grid sm:grid-cols-2 gap-px bg-[var(--border)] mb-12">
        {otherProjects.map((project, i) => (
          <motion.a
            key={project.title}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
            className="group bg-[var(--background)] hover:bg-[var(--surface)] transition-colors duration-300 p-6 flex flex-col gap-4"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-sm font-semibold text-[var(--foreground)] group-hover:text-[var(--foreground)] transition-colors leading-tight">
                {project.title}
              </h3>
              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={`font-mono text-[10px] px-2 py-0.5 border tracking-wider ${typeColor[project.type]}`}
                >
                  {project.type}
                </span>
                <span className="text-[var(--dimmer)] group-hover:text-[var(--accent)] transition-colors">
                  ↗
                </span>
              </div>
            </div>

            <p className="text-[var(--dim)] text-xs leading-relaxed flex-1">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] px-2 py-0.5 border border-[var(--border)] text-[var(--dimmer)] group-hover:border-[var(--border-hover)] group-hover:text-[var(--dim)] transition-all"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.a>
        ))}
      </div>

      {/* ── GitHub CTA ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="flex flex-col items-center text-center gap-6 py-10 border border-dashed border-[var(--border)] hover:border-[var(--border-hover)] transition-colors"
      >
        <div className="font-mono text-xs text-[var(--dim)] tracking-widest">
          . . . and more on GitHub
        </div>

        <div className="flex flex-col items-center gap-2">
          <p className="text-[var(--muted)] text-sm">
            Scripts, guides, tools, and ongoing experiments.
          </p>
          <p className="font-mono text-xs text-[var(--dimmer)]">
            github.com/Blur141
          </p>
        </div>

        <a
          href="https://github.com/Blur141"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center gap-3 px-8 py-3.5 border border-[var(--border-hover)] hover:border-[var(--accent)] transition-all duration-300 overflow-hidden"
        >
          {/* Hover fill */}
          <span className="absolute inset-0 bg-[var(--accent-vivid)] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />

          <svg
            className="relative z-10 w-4 h-4 text-[var(--muted)] group-hover:text-[var(--accent-on-vivid)] transition-colors duration-300"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
          <span className="relative z-10 font-mono text-sm text-[var(--muted)] group-hover:text-[var(--accent-on-vivid)] transition-colors duration-300 tracking-wider">
            View All on GitHub
          </span>
          <span className="relative z-10 font-mono text-sm text-[var(--dimmer)] group-hover:text-[var(--accent-on-vivid)] transition-colors duration-300">
            →
          </span>
        </a>
      </motion.div>
    </section>
  );
}
