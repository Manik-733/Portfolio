import React from "react";
import { motion } from "motion/react";
import { mono, serif, signal } from "./tokens.js";

// Facts from fleetdm/fleet#58222: 133 rows on my Mac before, 2 after.
const PR_URL = "https://github.com/fleetdm/fleet/pull/58222";

export default function FixStory() {
  return (
    <motion.a
      href={PR_URL}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -2 }}
      className="group mb-12 flex flex-col gap-4 rounded-2xl bg-white px-6 py-5 shadow-[0_18px_40px_-28px_rgba(15,17,21,0.5)] sm:flex-row sm:items-center sm:gap-8"
    >
      <p
        className="shrink-0 text-[clamp(2.2rem,4vw,3rem)] leading-none"
        style={{ fontFamily: serif }}
      >
        <span className="text-[#dc2626] line-through decoration-2">133</span>
        <span className="mx-2 text-black/30">→</span>
        <span style={{ color: signal }}>2</span>
      </p>
      <p className="flex-1 text-[16px] leading-snug text-black/75">
        <span
          className="mr-2 text-[10px] uppercase tracking-[0.18em] text-black/45"
          style={{ fontFamily: mono }}
        >
          Highlight
        </span>
        Fleet&apos;s macOS admin report listed every account on my Mac. Now it
        lists just the real admins.
      </p>
      <span
        className="shrink-0 text-[11px] uppercase tracking-[0.16em] text-black/50 transition-colors group-hover:text-black"
        style={{ fontFamily: mono }}
      >
        See the PR ↗
      </span>
    </motion.a>
  );
}
