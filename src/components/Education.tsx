"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const education = [
  {
    degree: "MSc Information Security",
    institution: "Indira Gandhi National Open University",
    period: "Jul 2025 – Jul 2027",
    status: "In Progress",
    description:
      "Focusing on cybersecurity fundamentals, risk management, digital forensics, and network and cloud security. Strengthens both technical and analytical skills required to secure enterprise systems and support cybersecurity operations.",
    tags: ["Risk Management", "Digital Forensics", "Network Security", "Cloud Security"],
  },
  {
    degree: "Bachelor of Computer Application",
    institution: "Brindavan College",
    period: "2019 – 2022",
    status: "Completed",
    description:
      "Three-year undergraduate program focused on computer science fundamentals and real-world application. Gained hands-on experience in programming, data structures, databases, and web development.",
    tags: ["Programming", "Data Structures", "Databases", "Web Development"],
  },
  {
    degree: "Diploma in Hardware & Networking",
    institution: "— Institution name here —",
    period: "— Year —",
    status: "Completed",
    description:
      "Foundational training in computer hardware components, network infrastructure, and system maintenance. Covered hardware troubleshooting, LAN/WAN networking, and IT support fundamentals.",
    tags: ["Hardware", "Networking", "LAN/WAN", "IT Support"],
  },
];

const certifications = [
  {
    title: "OCI 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    issued: "Sep 2025",
    href: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=8889F04BB9F2E9D346C74027BC6F8C9BD90BF6DEC1A03B50EE2D13386333CDB5",
    pdf: "/docs/OCI AI Foundations Associate.pdf",
    verified: false,
  },
  {
    title: "OCI 2025 Certified Foundations Associate",
    issuer: "Oracle",
    issued: "Jul 2025",
    href: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=8F80EA338326319ACD94AE73D43F9BE8BCD6F09073E6D03B42706387643442EA",
    pdf: "/docs/OCI Certified Foundations Associate.pdf",
    verified: false,
  },
  {
    title: "AWS Cloud Practitioner",
    issuer: "Reliable Network Technologies Ltd",
    issued: "Jan 2021",
    href: "/docs/AWS Cloud Practitioner.pdf",
    pdf: "/docs/AWS Cloud Practitioner.pdf",
    verified: false,
  },
  {
    title: "Linux Administration: The Complete Linux Bootcamp",
    issuer: "Udemy",
    issued: "Oct 2024",
    href: "/docs/Udemy Linux engineer.pdf",
    pdf: "/docs/Udemy Linux engineer.pdf",
    verified: false,
  },
  {
    title: "Linux on IBM LinuxONE — Technical Sales Intermediate",
    issuer: "IBM",
    issued: "Aug 2024",
    href: "/docs/Linux_on_IBM_LinuxONE_Technical_Sales_Intermediate_Badge20240809-7-h357fi.pdf",
    pdf: "/docs/Linux_on_IBM_LinuxONE_Technical_Sales_Intermediate_Badge20240809-7-h357fi.pdf",
    verified: false,
  },
  {
    title: "Professional Bootcamp in UX/UI Design",
    issuer: "DesignBoat UI/UX School",
    issued: "Jan 2023",
    href: null,
    pdf: null,
    verified: false,
  },
  {
    title: "Photography Certificate",
    issuer: "Competition Award",
    issued: "2018",
    href: "/docs/Photography.pdf",
    pdf: "/docs/Photography.pdf",
    verified: false,
  },
];

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="education"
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
          04 / Education & Certifications
        </p>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
          Knowledge
          <br />
          <span className="text-[var(--muted)]">& Credentials</span>
        </h2>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-16">
        {/* Education */}
        <div>
          <p className="font-mono text-xs text-[var(--dim)] tracking-widest uppercase mb-8">
            Degrees & Diplomas
          </p>
          <div className="space-y-0">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.15 }}
                className="relative pl-6 pb-10 border-l border-[var(--border)] last:border-l-0 last:pb-0"
              >
                <div className="absolute -left-[4.5px] top-1.5 w-2 h-2 rounded-full border border-[var(--accent)] bg-[var(--background)]" />

                <div className="flex flex-wrap items-start gap-3 mb-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-bold text-[var(--foreground)] leading-tight">
                      {edu.degree}
                    </h3>
                    <p className="font-mono text-xs text-[var(--accent)] mt-0.5">
                      {edu.institution}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-mono text-xs text-[var(--dim)]">{edu.period}</p>
                    <span
                      className={`inline-block mt-1 font-mono text-[10px] px-2 py-0.5 tracking-wider ${
                        edu.status === "In Progress"
                          ? "border border-[var(--accent-30)] text-[var(--accent)] bg-[var(--accent-05)]"
                          : "border border-[var(--border-hover)] text-[var(--dim)]"
                      }`}
                    >
                      {edu.status}
                    </span>
                  </div>
                </div>

                <p className="text-[var(--dim)] text-xs leading-relaxed mb-4">
                  {edu.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {edu.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] px-2 py-0.5 border border-[var(--border)] text-[var(--dimmer)] tracking-wide"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <p className="font-mono text-xs text-[var(--dim)] tracking-widest uppercase mb-8">
            Certifications
          </p>
          <div className="space-y-px">
            {certifications.map((cert, i) => {
              const isExternal = cert.href && cert.href.startsWith("http");
              const clickable = !!cert.href;

              const inner = (
                <div className={`flex items-start justify-between gap-4 p-4 border border-[var(--border)] transition-all duration-200 group ${clickable ? "hover:border-[var(--accent-30)] hover:bg-[var(--surface)] cursor-pointer" : "opacity-70"}`}>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <p className="text-[var(--foreground)] text-sm font-medium leading-tight group-hover:text-[var(--foreground)] transition-colors">
                        {cert.title}
                      </p>
                      {cert.verified && (
                        <span className="shrink-0 font-mono text-[9px] px-1.5 py-0.5 bg-[var(--accent-10)] border border-[var(--accent-20)] text-[var(--accent)] tracking-wider">
                          VERIFIED
                        </span>
                      )}
                    </div>
                    <p className="font-mono text-xs text-[var(--dim)]">
                      {cert.issuer} · {cert.issued}
                    </p>
                  </div>
                  {clickable && (
                    <div className="flex items-center gap-1.5 shrink-0 mt-0.5">
                      {cert.pdf && (
                        <span className="font-mono text-[9px] text-[var(--dimmer)] group-hover:text-[var(--dim)] transition-colors tracking-wider">
                          PDF
                        </span>
                      )}
                      <span className="text-[var(--dimmer)] group-hover:text-[var(--accent)] transition-colors text-sm">
                        ↗
                      </span>
                    </div>
                  )}
                </div>
              );

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                >
                  {clickable ? (
                    <a
                      href={cert.href!}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
