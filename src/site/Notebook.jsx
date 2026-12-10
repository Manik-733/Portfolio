import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ink, mono, serif, signal } from "./tokens.js";

const hand = '"Caveat", cursive';

// Same posts as src/content/posts, newest first. Titles drop the
// "Decrypting Diaries N:" prefix because the notebook shows the series once.
const entries = [
  {
    no: 5,
    slug: "decrypting-diaries-5",
    title: "I Used to Think Cybersecurity Was About Hackers",
    excerpt:
      "I used to think cybersecurity was mostly about hackers and flashy exploits, then I learned most of the real work is about trust, access, identity, and the boring controls that keep systems secure.",
    date: "Sep 17, 2026",
    short: "Sep '26",
    read: "5 min",
    tags: ["security", "identity"],
  },
  {
    no: 4,
    slug: "decrypting-diaries-4",
    title: "Stuxnet: When Code Went Nuclear",
    excerpt:
      "A deep dive into Stuxnet, the world's first cyber weapon that used code to cause real-world physical destruction.",
    date: "Oct 13, 2025",
    short: "Oct '25",
    read: "7 min",
    tags: ["security", "breach"],
  },
  {
    no: 3,
    slug: "decrypting-diaries-3",
    title: "First Blood: My First Real Pentest",
    excerpt:
      "A step-by-step walkthrough of my first penetration test on Metasploitable 2 using Kali Linux, from reconnaissance to root access and persistent control.",
    date: "Apr 21, 2025",
    short: "Apr '25",
    read: "8 min",
    tags: ["security", "breach"],
  },
  {
    no: 2,
    slug: "decrypting-diaries-2",
    title: "The Capital One Breach",
    excerpt:
      "An in-depth analysis of the Capital One data breach of 2019, its impact on cybersecurity, and the important lessons we can learn.",
    date: "Feb 17, 2025",
    short: "Feb '25",
    read: "10 min",
    tags: ["security", "breach"],
  },
  {
    no: 1,
    slug: "decrypting-diaries-1",
    title: "Manik's Encryptor on AWS",
    excerpt:
      "Discover my journey with Manik's Encryptor: from concept to AWS deployment, facing technical challenges and personal growth...",
    date: "Feb 10, 2025",
    short: "Feb '25",
    read: "8 min",
    tags: ["security", "networking"],
  },
];

const RULE = 34; // px between ruled lines
const paper = {
  backgroundColor: "#FBFBF8",
  backgroundImage: `repeating-linear-gradient(to bottom, transparent 0, transparent ${
    RULE - 1
  }px, rgba(37,71,255,0.13) ${RULE - 1}px, rgba(37,71,255,0.13) ${RULE}px)`,
  backgroundPosition: "0 22px",
};

function Page({ children, side, className = "" }) {
  return (
    <div
      className={`relative overflow-hidden px-6 pb-10 pt-8 sm:px-10 lg:min-h-[500px] ${className}`}
      style={paper}
    >
      {/* red margin line */}
      <span
        className={`pointer-events-none absolute inset-y-0 w-px bg-[#E5484D]/50 ${
          side === "left" ? "left-[52px] sm:left-[64px]" : "left-[52px] sm:left-[64px]"
        }`}
      />
      <div className="relative pl-[34px] sm:pl-[40px]">{children}</div>
    </div>
  );
}

function Rings() {
  return (
    <div className="pointer-events-none absolute inset-y-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col justify-between lg:flex">
      {Array.from({ length: 11 }).map((_, i) => (
        <span
          key={i}
          className="block h-[14px] w-[46px] rounded-full border-[3px] border-[#8B8F96] bg-transparent shadow-[0_2px_0_rgba(0,0,0,0.15)]"
          style={{ background: "linear-gradient(#C9CCD1, #7E828A)", WebkitMask: "radial-gradient(farthest-side, transparent 60%, #000 62%)" }}
        />
      ))}
    </div>
  );
}

function Book() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const e = entries[active];

  const open = (i) => {
    if (i === active) return;
    setDir(i > active ? 1 : -1);
    setActive(i);
  };

  return (
    <div className="relative rounded-[22px] bg-[#1A1D24] p-2.5 shadow-[0_40px_80px_-30px_rgba(15,17,21,0.65)] sm:p-3.5">
      <div className="relative grid overflow-hidden rounded-[14px] lg:grid-cols-2">
        <Rings />

        {/* LEFT: contents */}
        <Page side="left" className="border-b border-black/10 lg:border-b-0 lg:border-r lg:shadow-[inset_-24px_0_30px_-24px_rgba(0,0,0,0.18)]">
          <div className="flex items-baseline justify-between" style={{ height: RULE * 2 }}>
            <p
              className="text-[11px] uppercase tracking-[0.22em] text-black/50"
              style={{ fontFamily: mono }}
            >
              Contents
            </p>
            <p className="text-[22px] text-black/45" style={{ fontFamily: hand }}>
              Manik's notes
            </p>
          </div>
          <ol>
            {entries.map((en, i) => {
              const on = i === active;
              return (
                <li key={en.slug}>
                  <button
                    onClick={() => open(i)}
                    className="group relative flex w-full items-start gap-4 text-left"
                    style={{ minHeight: RULE * 2 }}
                  >
                    <span
                      className="w-7 shrink-0 pt-[7px] text-[11px] tabular-nums text-black/40"
                      style={{ fontFamily: mono }}
                    >
                      {String(en.no).padStart(2, "0")}
                    </span>
                    <span
                      className={`relative min-w-0 flex-1 text-[19px] leading-[34px] transition-colors sm:text-[21px] ${
                        on ? "text-black" : "text-black/70 group-hover:text-black"
                      }`}
                      style={{ fontFamily: serif }}
                    >
                      {/* highlighter swipe on the open entry, across every line of the title */}
                      <span
                        className="rounded-[3px] px-1 -mx-1"
                        style={{
                          backgroundImage: "linear-gradient(rgba(255,226,74,0.55), rgba(255,226,74,0.55))",
                          backgroundRepeat: "no-repeat",
                          backgroundPosition: "0 55%",
                          backgroundSize: on ? "100% 22px" : "0% 22px",
                          transition: "background-size 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                          WebkitBoxDecorationBreak: "clone",
                          boxDecorationBreak: "clone",
                        }}
                      >
                        {en.title}
                      </span>
                    </span>
                    <span
                      className="shrink-0 pt-[3px] text-[20px] text-black/40"
                      style={{ fontFamily: hand }}
                    >
                      {en.short}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </Page>

        {/* RIGHT: the open entry, turning like a page */}
        <div className="relative [perspective:1800px]">
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.div
              key={e.slug}
              custom={dir}
              variants={{
                enter: (d) => ({ rotateY: d > 0 ? 70 : -20, opacity: 0 }),
                center: { rotateY: 0, opacity: 1 },
                exit: (d) => ({ rotateY: d > 0 ? -20 : 70, opacity: 0 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "left center" }}
              className="h-full"
            >
              <Page side="right" className="h-full">
                <div className="flex items-baseline justify-between" style={{ height: RULE * 2 }}>
                  <p
                    className="text-[11px] uppercase tracking-[0.22em] text-black/50"
                    style={{ fontFamily: mono }}
                  >
                    Entry No. {String(e.no).padStart(2, "0")}
                  </p>
                  <p className="text-[22px] text-black/50" style={{ fontFamily: hand }}>
                    {e.date}
                  </p>
                </div>
                <h3
                  className="text-[clamp(2rem,3.6vw,3rem)] leading-[1.05] tracking-[-0.01em]"
                  style={{ fontFamily: serif }}
                >
                  {e.title}
                </h3>
                <p
                  className="mt-6 text-[16px] text-black/70 sm:text-[17px]"
                  style={{ lineHeight: `${RULE}px` }}
                >
                  {e.excerpt}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1">
                  {e.tags.map((t) => (
                    <span key={t} className="text-[22px]" style={{ fontFamily: hand, color: signal }}>
                      #{t}
                    </span>
                  ))}
                  <span
                    className="text-[11px] uppercase tracking-[0.16em] text-black/45"
                    style={{ fontFamily: mono }}
                  >
                    · {e.read} read
                  </span>
                </div>
                <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                  <Link
                    to={`/blog/${e.slug}`}
                    className="group inline-flex items-center gap-3 rounded-full px-5 py-3 text-[12px] uppercase tracking-[0.16em] text-white"
                    style={{ fontFamily: mono, background: ink }}
                  >
                    Read the entry
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                  <div className="flex items-center gap-2" style={{ fontFamily: mono }}>
                    <button
                      onClick={() => open(Math.max(0, active - 1))}
                      disabled={active === 0}
                      className="h-10 w-10 rounded-full border border-black/15 text-[14px] transition-colors hover:border-black disabled:opacity-30"
                      aria-label="Newer entry"
                    >
                      ←
                    </button>
                    <button
                      onClick={() => open(Math.min(entries.length - 1, active + 1))}
                      disabled={active === entries.length - 1}
                      className="h-10 w-10 rounded-full border border-black/15 text-[14px] transition-colors hover:border-black disabled:opacity-30"
                      aria-label="Older entry"
                    >
                      →
                    </button>
                  </div>
                </div>
              </Page>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// The notebook drops down from the nav bar. Esc, the ×, or a click outside closes it.
export default function NotebookPopdown({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (ev) => ev.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="nb"
          className="fixed inset-0 z-[60] overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="absolute inset-0 bg-[#0F1115]/35 backdrop-blur-[3px]" onClick={onClose} />
          <motion.div
            className="relative mx-auto mt-[72px] max-w-[1100px] px-3 pb-10 sm:mt-[78px] sm:px-6"
            style={{ transformOrigin: "top center", transformPerspective: 1600 }}
            initial={{ y: -40, rotateX: -18, opacity: 0 }}
            animate={{ y: 0, rotateX: 0, opacity: 1 }}
            exit={{ y: -30, rotateX: -12, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
          >
            <div className="mb-3 flex items-center justify-between px-1 text-[#ECEEEA]">
              <p className="text-[11px] uppercase tracking-[0.2em]" style={{ fontFamily: mono }}>
                Notebook · Decrypting Diaries
              </p>
              <button
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ECEEEA] text-[18px] leading-none text-black transition-transform hover:rotate-90"
                aria-label="Close notebook"
              >
                ×
              </button>
            </div>
            <Book />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
