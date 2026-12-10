import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ink, mono, serif, signal } from "./tokens.js";
import { TitleText, SubText } from "./Type.jsx";

const projects = [
  {
    id: "greenlight",
    title: "Greenlight",
    kind: "Full-stack · Web app",
    blurb:
      "A film and TV collaboration platform where student and independent creators publish projects, manage verified cast and crew credits, and build a public filmography, with ratings, discovery feeds and moderation tools.",
    tags: ["React", "TypeScript", "Next.js", "Supabase", "Tailwind"],
    links: [
      ["Live demo", "https://greenlight-4jt7.vercel.app/"],
      ["GitHub", "https://github.com/Manik-733/Greenlight"],
    ],
    shot: "/img/greenlight.jpg",
  },
  {
    id: "yap",
    title: "Yap",
    kind: "Mobile · iOS & Android",
    blurb:
      "Helps people in the same place, like a café or a campus lounge, start a spontaneous in-person conversation: go live, see who nearby is up for a chat, and say hi. Real-time requests and chat on Supabase with row-level security.",
    tags: ["React Native", "Expo", "TypeScript", "Supabase"],
    links: [["GitHub", "https://github.com/SUMMERxKx/YapMap"]],
    spec: [
      ["Course", "COMP 2160 Mobile App Dev"],
      ["Team", "Two-person team"],
      ["Platforms", "iOS · Android"],
    ],
  },
  {
    id: "motionlens",
    title: "MotionLens",
    kind: "AI · Browser app",
    blurb:
      "Real-time movement analysis that runs entirely in the browser. It watches someone exercise through a webcam or video file, measures joint angles, counts reps and compares left and right sides. The video never leaves the user's computer.",
    tags: ["TypeScript", "React", "MediaPipe", "Vite"],
    links: [],
    spec: [
      ["Course", "COMP 3710 Applied AI"],
      ["Team", "Team course project"],
      ["Model", "MediaPipe Pose Landmarker"],
    ],
  },
  {
    id: "encryptor",
    title: "Manik's Encryptor",
    kind: "Security · Web app",
    blurb:
      "A security-focused web application with authentication, authorization, RBAC, secure session management, encryption and protected data workflows.",
    tags: ["Python", "Flask", "AWS", "SQL"],
    links: [["GitHub", "https://github.com/Manik-733/Manik-s-Encryptor"]],
    spec: [
      ["Focus", "Auth · RBAC · Encryption"],
      ["Backend", "Python · Flask"],
      ["Hosting", "AWS"],
    ],
  },
  {
    id: "network",
    title: "Network Traffic Analysis Tool",
    kind: "Networking · Python",
    blurb:
      "A Python tool that processes network traffic, identifies anomalous patterns, and generates security metrics and visualizations for investigation.",
    tags: ["Python", "Pandas", "NumPy", "Matplotlib"],
    links: [["GitHub", "https://github.com/Manik-733/Network-Analysis-Tool"]],
    spec: [
      ["Input", "Network traffic"],
      ["Output", "Metrics · Charts"],
      ["Stack", "Pandas · NumPy"],
    ],
  },
];

const folderBg = "#DCDFD8";
const ease = [0.22, 1, 0.36, 1];

function PaperClip() {
  return (
    <svg
      width="22"
      height="58"
      viewBox="0 0 22 58"
      className="absolute -top-5 right-10 z-10 drop-shadow-sm"
      aria-hidden
    >
      <path
        d="M6 40 V10 a5 5 0 0 1 10 0 V46 a8 8 0 0 1 -16 0 V16"
        fill="none"
        stroke="#9aa0a6"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Attachment({ p }) {
  if (p.shot) {
    return (
      <motion.div
        key={p.id + "-shot"}
        initial={{ y: 40, rotate: 0, opacity: 0 }}
        animate={{ y: 0, rotate: 2, opacity: 1 }}
        exit={{ y: 30, opacity: 0, transition: { duration: 0.2 } }}
        transition={{ type: "spring", stiffness: 160, damping: 18, delay: 0.1 }}
        whileHover={{ rotate: 0, scale: 1.02 }}
        className="relative bg-white p-2 shadow-[0_20px_40px_-18px_rgba(15,17,21,0.45)]"
      >
        <PaperClip />
        <img
          src={p.shot}
          alt={`${p.title} screenshot`}
          className="block aspect-[16/10] w-full object-cover object-top"
          draggable={false}
        />
      </motion.div>
    );
  }

  // No public screenshot: an index card with the facts instead.
  return (
    <motion.div
      key={p.id + "-card"}
      initial={{ y: 40, rotate: 0, opacity: 0 }}
      animate={{ y: 0, rotate: -1.5, opacity: 1 }}
      exit={{ y: 30, opacity: 0, transition: { duration: 0.2 } }}
      transition={{ type: "spring", stiffness: 160, damping: 18, delay: 0.1 }}
      whileHover={{ rotate: 0 }}
      className="relative bg-white shadow-[0_20px_40px_-18px_rgba(15,17,21,0.45)]"
      style={{
        backgroundImage:
          "repeating-linear-gradient(to bottom, transparent 0 31px, rgba(37,71,255,0.12) 31px 32px)",
        backgroundPosition: "0 64px",
      }}
    >
      <PaperClip />
      <div className="border-b-2 px-6 pb-3 pt-7" style={{ borderColor: "rgba(220,38,38,0.35)" }}>
        <p
          className="text-[10px] uppercase tracking-[0.25em] text-black/45"
          style={{ fontFamily: mono }}
        >
          Project file
        </p>
        <p className="mt-1 text-[30px] leading-tight" style={{ fontFamily: serif }}>
          {p.title}
        </p>
      </div>
      <dl className="px-6 pb-6 pt-1" style={{ fontFamily: mono }}>
        {p.spec.map(([k, v]) => (
          <div key={k} className="flex h-8 items-end justify-between gap-4 text-[13px]">
            <dt className="uppercase text-black/45">{k}</dt>
            <dd className="text-right">{v}</dd>
          </div>
        ))}
      </dl>
    </motion.div>
  );
}

export default function Folders() {
  const [active, setActive] = useState(0);
  const tabsRef = useRef([]);
  const p = projects[active];

  const onKey = (e) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + projects.length) % projects.length;
    setActive(next);
    tabsRef.current[next]?.focus();
  };

  return (
    <section id="projects" className="px-5 py-20 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div>
            <p
              className="text-[11px] uppercase tracking-[0.2em] text-black/50"
              style={{ fontFamily: mono }}
            >
              05 · More work
            </p>
            <h2
              className="mt-4 text-[clamp(4rem,10vw,8.5rem)] leading-[0.85] tracking-[-0.02em]"
              style={{ fontFamily: serif }}
            >
              <TitleText>Projects</TitleText>
            </h2>
            <p
              className="mt-3 text-[clamp(1.6rem,3vw,2.4rem)] italic leading-tight text-black/55"
              style={{ fontFamily: serif }}
            >
              <SubText>the rest of the filing cabinet.</SubText>
            </p>
          </div>
          <div className="self-end lg:max-w-md lg:justify-self-end">
            <p
              className="text-[11px] uppercase tracking-[0.2em] text-black/50"
              style={{ fontFamily: mono }}
            >
              {projects.length} folders · click a tab to open one
            </p>
            <p className="mt-3 text-lg text-black/60">
              Open a folder to see what I built, what it runs on, and where to
              find it.
            </p>
          </div>
        </div>

        {/* Folder tabs */}
        <div
          role="tablist"
          aria-label="Projects"
          onKeyDown={onKey}
          className="relative z-10 -mb-px flex gap-1 overflow-x-auto pl-2 [scrollbar-width:none]"
        >
          {projects.map((proj, i) => {
            const on = i === active;
            return (
              <motion.button
                key={proj.id}
                ref={(el) => (tabsRef.current[i] = el)}
                role="tab"
                aria-selected={on}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                animate={{ y: on ? 0 : 8 }}
                whileHover={on ? {} : { y: 2 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="relative shrink-0 cursor-pointer overflow-hidden rounded-t-xl px-5 pb-5 pt-3.5 text-left outline-none focus-visible:ring-2"
                style={{
                  background: on ? folderBg : "#C9CDC4",
                  fontFamily: mono,
                }}
              >
                {on && (
                  <motion.span
                    layoutId="folder-tab-marker"
                    className="absolute inset-x-0 top-0 h-[3px]"
                    style={{ background: signal }}
                    transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  />
                )}
                <span className={`block text-[10px] tracking-[0.18em] ${on ? "text-black/50" : "text-black/45"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`mt-0.5 block whitespace-nowrap text-[13px] uppercase tracking-[0.12em] ${
                    on ? "text-black" : "text-black/70"
                  }`}
                >
                  {proj.title}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Folder body with a stack of folders peeking behind it */}
        <div className="relative">
          <div className="absolute inset-x-3 -bottom-3 h-full rounded-2xl" style={{ background: "#D3D6CF" }} />
          <div className="absolute inset-x-6 -bottom-6 h-full rounded-2xl" style={{ background: "#CACDC5" }} />

          <div
            className="relative min-h-[520px] overflow-hidden rounded-2xl rounded-tl-none p-6 sm:p-10 lg:p-14"
            style={{ background: folderBg }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease }}
                className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16"
              >
                <div>
                  <p
                    className="text-[11px] uppercase tracking-[0.2em] text-black/50"
                    style={{ fontFamily: mono }}
                  >
                    No. {String(active + 1).padStart(2, "0")} · {p.kind}
                  </p>
                  <h3
                    className="mt-4 text-[clamp(2.6rem,5vw,4.5rem)] leading-[0.95]"
                    style={{ fontFamily: serif }}
                  >
                    {p.title}
                  </h3>
                  <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-black/70">
                    {p.blurb}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {p.tags.map((t, i) => (
                      <motion.span
                        key={t}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + i * 0.04 }}
                        className="rounded-full border border-black/25 px-3 py-1 text-[11px]"
                        style={{ fontFamily: mono }}
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>

                  <div
                    className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-[12px] uppercase tracking-[0.16em]"
                    style={{ fontFamily: mono }}
                  >
                    {p.links.length === 0 && (
                      <span className="text-black/40">Private repo · course project</span>
                    )}
                    {p.links.map(([label, href]) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1"
                      >
                        <span className="border-b border-black/30 pb-0.5 transition-colors group-hover:border-black">
                          {label}
                        </span>
                        <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                          ↗
                        </span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="relative px-2 pt-4">
                  <Attachment p={p} />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Prev / next */}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-6">
              <div className="flex items-center gap-2">
                {projects.map((proj, i) => (
                  <button
                    key={proj.id}
                    aria-label={`Open ${proj.title}`}
                    onClick={() => setActive(i)}
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: i === active ? 28 : 8,
                      background: i === active ? ink : "rgba(15,17,21,0.25)",
                    }}
                  />
                ))}
                <span className="ml-3 text-[11px] uppercase tracking-[0.18em] text-black/50" style={{ fontFamily: mono }}>
                  {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                </span>
              </div>
              <div className="flex items-center gap-2" style={{ fontFamily: mono }}>
                <button
                  aria-label="Previous project"
                  onClick={() => setActive((a) => (a - 1 + projects.length) % projects.length)}
                  className="grid h-11 w-11 place-items-center rounded-full border border-black/25 text-[15px] transition-colors hover:bg-black hover:text-white"
                >
                  ←
                </button>
                <motion.button
                  onClick={() => setActive((a) => (a + 1) % projects.length)}
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex h-11 items-center gap-3 rounded-full px-5 text-[12px] uppercase tracking-[0.14em] text-white"
                  style={{ background: ink }}
                >
                  <span className="text-white/55">Next</span>
                  <span className="max-w-[12rem] truncate">{projects[(active + 1) % projects.length].title}</span>
                  <span aria-hidden>→</span>
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

