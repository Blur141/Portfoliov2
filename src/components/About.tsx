"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "2+", label: "Years Experience" },
  { value: "7", label: "Certifications" },
  { value: "4", label: "Languages Spoken" },
];

const languages = ["English", "Malayalam", "Tamil", "Hindi"];

const interests = [
  { label: "Linux Engineering", icon: "✦", desc: "Enterprise OS & automation" },
  { label: "Cybersecurity", icon: "◈", desc: "Threat detection & SOC ops" },
  { label: "Cloud Infrastructure", icon: "◇", desc: "OCI & AWS" },
  { label: "Vibe Coding", icon: "⬡", desc: "AI-assisted development" },
  { label: "UX/UI Design", icon: "◻", desc: "Design bootcamp grad" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="py-24 px-6 max-w-6xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <p className="font-mono text-xs text-[var(--accent)] tracking-widest uppercase mb-3">
          01 / About
        </p>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
          The Engineer
          <br />
          <span className="text-[var(--muted)]">Behind the Terminal</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-16 items-start">
        {/* Left: Bio */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="space-y-6"
        >
          <p className="text-[var(--muted)] leading-relaxed text-base">
            I&apos;m <span className="text-[var(--foreground)] font-medium">Mohammed Niyas NF</span>, a Linux Engineer based in Dubai, UAE, with over two years of experience managing enterprise-grade Oracle Linux and Ubuntu environments for multi-client infrastructures.
          </p>

          <p className="text-[var(--muted)] leading-relaxed text-base">
            My day-to-day involves keeping mission-critical systems highly available, building automation with Bash and Ansible, and handling incident response through SOC and NOC workflows — all while maintaining strict security and SLA compliance.
          </p>

          <p className="text-[var(--muted)] leading-relaxed text-base">
            My drive for security pushed me beyond operations — I built{" "}
            <span className="text-[var(--accent)] font-mono">ORION IDS</span>, a production-grade Network Intrusion Detection System as my MSc capstone. It features live packet capture, a real-time threat dashboard, and detects nine distinct attack vectors at sub-100ms latency.
          </p>

          <p className="text-[var(--muted)] leading-relaxed text-base">
            I&apos;m actively transitioning into a cybersecurity engineering role — focused on SOC operations, cloud security, and infrastructure hardening. I also enjoy{" "}
            <span className="text-[var(--foreground)] font-medium">vibe coding</span>: using AI as a development partner to prototype security tools rapidly and efficiently.
          </p>

          {/* Languages */}
          <div className="pt-2">
            <p className="font-mono text-xs text-[var(--dim)] tracking-widest uppercase mb-3">
              Spoken Languages
            </p>
            <div className="flex flex-wrap gap-2">
              {languages.map((lang) => (
                <span
                  key={lang}
                  className="font-mono text-xs px-3 py-1.5 border border-[var(--border)] text-[var(--muted)] tracking-wider hover:border-[var(--border-hover)] transition-colors"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right: Stats + Interests + Focus */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="space-y-8"
        >
          {/* Stats */}
          <div className="grid grid-cols-3 gap-px bg-[var(--border)]">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="bg-[var(--background)] p-5 hover:bg-[var(--surface)] transition-colors"
              >
                <div className="font-bold text-3xl text-[var(--accent)] mb-1 font-mono">
                  {stat.value}
                </div>
                <div className="text-[10px] text-[var(--dim)] tracking-wider uppercase font-mono leading-tight">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Vibe Coder card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="border border-[var(--border)] p-5 bg-[var(--surface)] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-16 h-16 bg-[var(--accent-05)] rounded-bl-full" />
            <div className="flex items-start gap-3">
              <span className="text-[var(--accent)] mt-0.5 text-base">✦</span>
              <div>
                <p className="font-mono text-xs text-[var(--accent)] tracking-widest uppercase mb-2">
                  Vibe Coder
                </p>
                <p className="text-[var(--dim)] text-xs leading-relaxed">
                  I prototype rapidly using AI as a development partner — turning security ideas into working tools faster than traditional cycles. ORION IDS was partly shaped this way.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Interests */}
          <div>
            <p className="font-mono text-xs text-[var(--dim)] tracking-widest uppercase mb-4">
              Interests
            </p>
            <div className="space-y-2.5">
              {interests.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.6 + i * 0.07 }}
                  className="flex items-center gap-3 group"
                >
                  <span className="font-mono text-[var(--accent)] text-xs w-4 shrink-0">
                    {item.icon}
                  </span>
                  <span className="text-sm text-[var(--foreground)]">{item.label}</span>
                  <span className="font-mono text-xs text-[var(--dimmer)]">
                    — {item.desc}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Current focus */}
          <div>
            <p className="font-mono text-xs text-[var(--dim)] tracking-widest uppercase mb-4">
              Current Focus
            </p>
            <div className="space-y-2.5">
              {[
                "MSc Information Security — IGNOU",
                "Transitioning into SOC & Cloud Security",
                "ORION IDS — continued development",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.8 + i * 0.08 }}
                  className="flex items-start gap-2.5"
                >
                  <span className="mt-2 w-1 h-1 rounded-full bg-[var(--accent)] shrink-0" />
                  <span className="text-[var(--muted)] text-sm">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
