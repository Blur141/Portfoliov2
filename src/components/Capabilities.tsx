"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const capabilities = [
  {
    index: "01",
    bracket: "{",
    closeBracket: "}",
    title: "Linux Infrastructure",
    description:
      "Enterprise-grade OS administration and hardening across multi-client environments.",
    skills: [
      "Oracle Linux",
      "Ubuntu Server",
      "RHEL",
      "Bash Scripting",
      "Ansible",
      "Server Hardening",
    ],
    color: "#00ff88",
  },
  {
    index: "02",
    bracket: "[",
    closeBracket: "]",
    title: "Security & SOC/NOC",
    description:
      "Actively upskilling in threat detection, incident response, and SOC workflows.",
    skills: [
      "Network Intrusion Detection",
      "Packet Analysis (Scapy)",
      "ARP / SYN / DNS Threats",
      "SOC / NOC Operations",
      "ITSM & Change Management",
    ],
    color: "#00ff88",
  },
  {
    index: "03",
    bracket: "<",
    closeBracket: "/>",
    title: "Cloud & Virtualisation",
    description:
      "Building foundational knowledge in cloud platforms and scalable infrastructure.",
    skills: [
      "Oracle Cloud (OCI)",
      "Amazon Web Services",
      "OLVM / Oracle VM",
      "ILOM",
      "Docker",
    ],
    color: "#00ff88",
  },
  {
    index: "04",
    bracket: "{",
    closeBracket: "}",
    title: "Development",
    description:
      "Full-stack tooling to build security monitoring and automation systems.",
    skills: ["Python", "FastAPI", "React", "REST APIs & WebSocket", "Git"],
    color: "#00ff88",
  },
];

export default function Capabilities() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="capabilities"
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
          03 / Capabilities
        </p>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
          What I Build
          <br />
          <span className="text-[var(--muted)]">& Operate</span>
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 gap-px bg-[var(--border)]">
        {capabilities.map((cap, i) => (
          <motion.div
            key={cap.index}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
            className="bg-[var(--background)] p-8 group hover:bg-[var(--surface)] transition-colors duration-300"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <span className="font-mono text-xs text-[var(--dimmer)] tracking-widest">
                {cap.index}
              </span>
              <span className="font-mono text-lg text-[var(--accent)] opacity-40 group-hover:opacity-100 transition-opacity">
                {cap.bracket}
                {cap.closeBracket}
              </span>
            </div>

            <h3 className="text-xl font-bold mb-3 text-[var(--foreground)] group-hover:text-[var(--foreground)] transition-colors">
              {cap.title}
            </h3>
            <p className="text-[var(--dim)] text-sm leading-relaxed mb-6">
              {cap.description}
            </p>

            {/* Skills */}
            <div className="flex flex-wrap gap-2">
              {cap.skills.map((skill) => (
                <span
                  key={skill}
                  className="font-mono text-xs px-2.5 py-1 border border-[var(--border)] text-[var(--muted)] group-hover:border-[var(--border-hover)] transition-colors tracking-wide"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
