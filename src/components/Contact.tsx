"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const socials = [
  {
    label: "Email",
    value: "mohammedniyas654@gmail.com",
    href: "mailto:mohammedniyas654@gmail.com",
    mono: true,
  },
  {
    label: "LinkedIn",
    value: "mohammedniyasnf",
    href: "https://www.linkedin.com/in/mohammedniyasnf/",
    mono: false,
  },
  {
    label: "GitHub",
    value: "Blur141",
    href: "https://github.com/Blur141",
    mono: false,
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="contact"
      ref={ref}
      className="py-24 px-6 max-w-6xl mx-auto w-full"
    >
      {/* Divider */}
      <div className="h-px bg-[var(--border)] mb-24" />

      <div className="grid md:grid-cols-2 gap-16 items-start">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-xs text-[var(--accent)] tracking-widest uppercase mb-3">
            08 / Contact
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            Let&apos;s Work
            <br />
            <span className="text-[var(--muted)]">Together</span>
          </h2>
          <p className="text-[var(--muted)] text-sm leading-relaxed max-w-sm">
            I&apos;m actively looking for opportunities in cybersecurity
            engineering — SOC operations, cloud security, or infrastructure
            hardening. Open to full-time roles and collaborations.
          </p>

          <motion.a
            href="mailto:mohammedniyas654@gmail.com"
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="inline-block mt-8 px-6 py-3 bg-[var(--accent-vivid)] text-[var(--accent-on-vivid)] font-mono text-sm font-semibold tracking-wider uppercase hover:bg-[var(--accent-vivid-hover)] transition-colors duration-200"
          >
            Get In Touch
          </motion.a>
        </motion.div>

        {/* Right: Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-px"
        >
          {socials.map((s, i) => (
            <motion.a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("mailto") ? "_self" : "_blank"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="flex items-center justify-between p-5 border border-[var(--border)] hover:border-[var(--accent-30)] hover:bg-[var(--surface)] transition-all duration-200 group"
            >
              <div>
                <p className="font-mono text-xs text-[var(--dim)] tracking-widest uppercase mb-1">
                  {s.label}
                </p>
                <p
                  className={`text-[var(--muted)] group-hover:text-[var(--foreground)] transition-colors text-sm ${
                    s.mono ? "font-mono" : ""
                  }`}
                >
                  {s.value}
                </p>
              </div>
              <span className="text-[var(--dimmer)] group-hover:text-[var(--accent)] transition-colors text-lg">
                ↗
              </span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
