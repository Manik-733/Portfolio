import React from "react";
import { motion } from "motion/react";
import { mono, serif } from "./tokens.js";

// The two headline certifications, with their official Credly badge images.
const certs = [
  {
    id: "aws",
    issuer: "Amazon Web Services",
    name: "AWS Certified Solutions Architect",
    level: "Associate",
    date: "Issued Jul 2026",
    badge:
      "/img/aws-saa.png",
    href: "https://www.credly.com/badges/87ec9c15-52a0-4805-8601-9779d7decdd5/public_url",
  },
  {
    id: "secplus",
    issuer: "CompTIA",
    name: "CompTIA Security+",
    level: null,
    date: "Issued Aug 2025 · Valid to Aug 2028",
    badge:
      "/img/security-plus.png",
    href: "https://www.credly.com/badges/fda9c7b1-d278-4b41-be10-427c4b1a26c7/",
  },
];

// Education, shown as a card next to the certifications.
function EducationCard() {
  return (
    <motion.div
      id="education"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ delay: 0.16, duration: 0.45 }}
      className="flex items-center gap-5 rounded-[22px] bg-white px-5 py-4 shadow-[0_20px_40px_-30px_rgba(15,17,21,0.5)] md:col-span-2 lg:col-span-1"
    >
      <div
        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-black text-[13px] tracking-[0.12em] sm:h-[72px] sm:w-[72px]"
        style={{ fontFamily: mono }}
        aria-hidden="true"
      >
        TRU
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] uppercase tracking-[0.2em] text-black/45" style={{ fontFamily: mono }}>
          Education · Thompson Rivers University
        </p>
        <p className="mt-1 text-[22px] leading-[1.1] sm:text-[24px]" style={{ fontFamily: serif }}>
          Bachelor of Computing Science <span className="italic">(Co-op)</span>
        </p>
        <p className="mt-1 text-[10.5px] uppercase tracking-[0.14em] text-black/45" style={{ fontFamily: mono }}>
          Sep 2022 — Apr 2027 · Dean&apos;s List · GPA 4.02/4.33
        </p>
      </div>
    </motion.div>
  );
}

// The two certifications plus education; sits at the top of the Toolkit section.
export default function CertStrip() {
  return (
    <div id="certifications" className="mb-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
      {certs.map((c, i) => (
        <motion.a
          key={c.id}
          href={c.href}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ delay: i * 0.08, duration: 0.45 }}
          whileHover="hover"
          className="group flex items-center gap-5 rounded-[22px] bg-white px-5 py-4 shadow-[0_20px_40px_-30px_rgba(15,17,21,0.5)]"
        >
          <motion.img
            src={c.badge}
            alt={`${c.name} badge`}
            variants={{ hover: { rotate: -6, scale: 1.08 } }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="h-16 w-16 shrink-0 object-contain sm:h-[72px] sm:w-[72px]"
            draggable={false}
          />
          <div className="min-w-0 flex-1">
            <p className="text-[10px] uppercase tracking-[0.2em] text-black/45" style={{ fontFamily: mono }}>
              Certified · {c.issuer}
            </p>
            <p className="mt-1 text-[22px] leading-[1.1] sm:text-[24px]" style={{ fontFamily: serif }}>
              {c.name}
              {c.level && <span className="italic"> {c.level}</span>}
            </p>
            <p className="mt-1 text-[10.5px] uppercase tracking-[0.14em] text-black/45" style={{ fontFamily: mono }}>
              {c.date}
            </p>
          </div>
          <span
            className="hidden shrink-0 text-[11px] uppercase tracking-[0.16em] text-black/50 transition-colors group-hover:text-black sm:inline"
            style={{ fontFamily: mono }}
          >
            Verify ↗
          </span>
        </motion.a>
      ))}
      <EducationCard />
    </div>
  );
}
