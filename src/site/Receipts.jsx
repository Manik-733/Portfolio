import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ink, mono, serif, signal } from "./tokens.js";
import { TitleText, SubText } from "./Type.jsx";

const jobs = [
  {
    id: "sap",
    terminal: "Terminal 01",
    company: "SAP",
    role: "Support Engineer Intern",
    // Crop the logo's built-in white space: rendered size, top offset, visible height.
    logo: { src: "/sap.jpg", size: 150, top: 35, height: 78 },
    place: "Vancouver, BC · Hybrid",
    period: "Sep 2025 — May 2026",
    rows: [["Team", "iXp · Data & Platform"]],
    items: [
      "SAML integrations",
      "HTTPS integrations",
      "XML integrations",
      "Log analysis",
    ],
    total: ["Type", "Support"],
  },
  {
    id: "abcellera",
    terminal: "Terminal 02",
    company: "AbCellera",
    role: "Information Technology Intern",
    logo: { src: "/abcellera.jpg", size: 120, top: 18, height: 84 },
    place: "Vancouver, BC · On-site",
    period: "Jan 2025 — Aug 2025",
    rows: [],
    items: [
      "Okta",
      "Google Admin",
      "Intune · Jamf · Automox",
      "SentinelOne",
      "HoxHunt",
    ],
    total: ["Users supported", "500+"],
  },
];

const bars = Array.from({ length: 46 }, (_, i) => ((i * 5 + 2) % 4) + 1);

function Zigzag() {
  const teeth = 34;
  const w = 340;
  let p = "M0 0";
  for (let i = 0; i < teeth; i++) {
    const x = (i * w) / teeth;
    p += ` L${x + w / teeth / 2} 9 L${x + w / teeth} 0`;
  }
  p += " Z";
  return (
    <svg viewBox={`0 0 ${w} 9`} preserveAspectRatio="none" className="block h-[9px] w-full">
      <path d={p} fill="white" />
    </svg>
  );
}

function Dotted({ left, right, strong }) {
  return (
    <div className={`flex items-baseline gap-2 ${strong ? "text-[15px] font-semibold" : ""}`}>
      <span className="shrink-0">{left}</span>
      <span className="mb-[3px] flex-1 border-b border-dotted border-black/35" />
      <span className="shrink-0 text-right">{right}</span>
    </div>
  );
}

function Receipt({ job, printed }) {
  return (
    <div style={{ fontFamily: mono }} className="text-[12px] leading-[1.7] text-black/85">
      <div className="bg-white px-6 pb-5 pt-6 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
        <p className="text-center text-[10px] uppercase tracking-[0.3em] text-black/45">
          ** Work experience **
        </p>
        <div
          className="mx-auto mt-5 flex justify-center overflow-hidden"
          style={{ height: job.logo.height }}
        >
          <img
            src={job.logo.src}
            alt={`${job.company} logo`}
            draggable={false}
            className="max-w-none object-contain"
            style={{
              width: job.logo.size,
              height: job.logo.size,
              marginTop: -job.logo.top,
            }}
          />
        </div>
        <p
          className="mt-4 text-center text-[34px] leading-none text-black"
          style={{ fontFamily: serif }}
        >
          {job.company}
        </p>
        <p
          className="mt-1.5 text-center text-[19px] italic leading-tight text-black"
          style={{ fontFamily: serif }}
        >
          {job.role}
        </p>
        <p className="mt-2 text-center uppercase tracking-[0.12em] text-black/55">
          {job.place}
        </p>
        <p className="text-center uppercase tracking-[0.12em] text-black/55">{job.period}</p>

        {job.rows.length > 0 && <div className="my-4 border-t border-dashed border-black/30" />}
        {job.rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4">
            <span className="uppercase text-black/50">{k}</span>
            <span className="text-right">{v}</span>
          </div>
        ))}

        <div className="my-4 border-t border-dashed border-black/30" />
        <div className="mb-1 flex justify-between text-[10px] uppercase tracking-[0.2em] text-black/45">
          <span>Item</span>
          <span>Done</span>
        </div>
        {job.items.map((it) => (
          <Dotted key={it} left={it} right="✓" />
        ))}

        <div className="my-4 border-t border-dashed border-black/30" />
        <Dotted left={job.total[0].toUpperCase()} right={job.total[1]} strong />

        <div className="relative mt-6 flex flex-col items-center">
          <div className="flex h-10 items-stretch gap-[2px]">
            {bars.map((w, i) => (
              <span key={i} style={{ width: w, background: ink }} />
            ))}
          </div>
          <p className="mt-2 text-[10px] tracking-[0.3em] text-black/45">
            {job.id.toUpperCase()}-{job.period.slice(-4)}
          </p>

          {/* Stamp thumps on once the receipt has printed */}
          <AnimatePresence>
            {printed && (
              <motion.span
                initial={{ scale: 2.2, opacity: 0, rotate: -4 }}
                animate={{ scale: 1, opacity: 0.9, rotate: -11 }}
                transition={{ type: "spring", stiffness: 500, damping: 18 }}
                className="absolute -top-24 right-0 rounded-md border-[3px] px-3 py-1 text-[15px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: signal, borderColor: signal, mixBlendMode: "multiply" }}
              >
                Completed
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
      <Zigzag />
    </div>
  );
}

// Stutter-step keyframes so the paper feeds out like a real printer.
const feed = ["-100%", "-82%", "-80%", "-58%", "-56%", "-33%", "-31%", "-8%", "0%"];

function Printer({ job, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-25% 0px -25% 0px" });
  const [run, setRun] = useState(0);
  const [printing, setPrinting] = useState(false);
  const [printed, setPrinted] = useState(false);

  return (
    <div ref={ref} className="mx-auto w-full max-w-[360px]">
      {/* Printer body */}
      <motion.div
        animate={printing ? { x: [0, -1, 1, -1, 0] } : { x: 0 }}
        transition={printing ? { duration: 0.18, repeat: Infinity } : {}}
        className="relative z-10 rounded-2xl px-5 pb-4 pt-4 text-white"
        style={{ background: ink }}
      >
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-white/60" style={{ fontFamily: mono }}>
          <span>
            <span className="text-white">{job.company}</span> · {job.terminal}
          </span>
          <span className="flex items-center gap-2">
            {printing ? "Printing" : printed ? "Ready" : "Idle"}
            <span
              className="h-2 w-2 rounded-full"
              style={{
                background: printing ? "#facc15" : printed ? "#4ade80" : "rgba(255,255,255,0.25)",
                boxShadow: printing ? "0 0 8px #facc15" : printed ? "0 0 8px #4ade80" : "none",
              }}
            />
          </span>
        </div>
        {/* Paper slot */}
        <div className="mt-4 h-[6px] rounded-full bg-black shadow-[inset_0_2px_3px_rgba(0,0,0,0.9)] ring-1 ring-white/10" />
      </motion.div>

      {/* Paper comes out of the slot */}
      <div className="relative -mt-3 px-[10px] pt-3" style={{ clipPath: "inset(0 -200px -200px -200px)" }}>
        {inView && (
          <motion.div
            key={run}
            initial={{ y: "-100%" }}
            animate={{ y: feed }}
            transition={{ duration: 2.4, ease: "linear", delay: run === 0 ? delay : 0.1 }}
            onAnimationStart={() => {
              setPrinted(false);
              setPrinting(true);
            }}
            onAnimationComplete={() => {
              setPrinting(false);
              setPrinted(true);
            }}
          >
            {/* Once printed, the paper settles with a slight curl */}
            <motion.div
              animate={{ rotate: printed ? (job.id === "sap" ? -1.2 : 1.2) : 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 10 }}
              style={{ transformOrigin: "50% 0%" }}
              className="drop-shadow-[0_18px_24px_rgba(15,17,21,0.18)]"
            >
              <Receipt job={job} printed={printed} />
            </motion.div>
          </motion.div>
        )}
      </div>

      <div className="mt-5 text-center">
        <button
          onClick={() => {
            setPrinted(false);
            setRun((r) => r + 1);
          }}
          disabled={printing}
          className="text-[11px] uppercase tracking-[0.2em] text-black/50 underline-offset-4 hover:text-black hover:underline disabled:opacity-30"
          style={{ fontFamily: mono }}
        >
          ↻ Reprint
        </button>
      </div>
    </div>
  );
}

export default function Receipts() {
  return (
    <section id="experience" className="px-5 py-20 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-16 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div>
            <p
              className="text-[11px] uppercase tracking-[0.2em] text-black/50"
              style={{ fontFamily: mono }}
            >
              02 · Work history
            </p>
            <h2
              className="mt-4 text-[clamp(4rem,10vw,8.5rem)] leading-[0.85] tracking-[-0.02em]"
              style={{ fontFamily: serif }}
            >
              <TitleText>Experience</TitleText>
            </h2>
            <p
              className="mt-3 text-[clamp(1.6rem,3vw,2.4rem)] italic leading-tight text-black/55"
              style={{ fontFamily: serif }}
            >
              <SubText>where I&apos;ve clocked in.</SubText>
            </p>
          </div>
          <div className="self-end lg:max-w-md lg:justify-self-end">
            <p
              className="text-[11px] uppercase tracking-[0.2em] text-black/50"
              style={{ fontFamily: mono }}
            >
              2 roles · Jan 2025 — May 2026
            </p>
            <p className="mt-3 text-lg text-black/60">
              Each role prints out as you scroll to it. Hit reprint to run it
              again.
            </p>
          </div>
        </div>

        <div className="grid items-start gap-16 md:grid-cols-2 md:gap-10">
          {jobs.map((job, i) => (
            <Printer key={job.id} job={job} delay={i * 0.6} />
          ))}
        </div>
      </div>
    </section>
  );
}
