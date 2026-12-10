import React, { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { ink, mono, serif, signal } from "./tokens.js";
import { TitleText, SubText } from "./Type.jsx";

const URL = "https://www.threatle.com";

const features = [
  ["01", "Scored daily rounds"],
  ["02", "Topic practice"],
  ["03", "An explanation on every answer"],
];

const stack = ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Vercel"];

export default function Threatle() {
  const frameRef = useRef(null);
  const [hover, setHover] = useState(null);

  // The browser window tilts back and straightens up as it scrolls into view.
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "center center"],
  });
  const rotateX = useSpring(useTransform(scrollYProgress, [0, 1], [24, 0]), {
    stiffness: 120,
    damping: 24,
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);

  return (
    <section id="threatle" className="px-5 py-20 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <p
              className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-black/50"
              style={{ fontFamily: mono }}
            >
              04 · Featured project
              <span
                className="inline-flex items-center gap-1.5 rounded-full border border-black/15 px-2.5 py-0.5 text-black/70"
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-600" />
                </span>
                Live · Beta
              </span>
            </p>
            <h2
              className="mt-4 text-[clamp(4.5rem,13vw,11rem)] leading-[0.82] tracking-[-0.02em]"
              style={{ fontFamily: serif }}
            >
              <TitleText>Threatle</TitleText>
            </h2>
            <p
              className="mt-4 max-w-xl text-[clamp(1.5rem,2.6vw,2.2rem)] italic leading-tight text-black/60"
              style={{ fontFamily: serif }}
            >
              <SubText>a free cybersecurity learning platform I designed and built.</SubText>
            </p>
          </div>

          <div className="lg:pb-3">
            <ul>
              {features.map(([n, label], i) => (
                <motion.li
                  key={n}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(null)}
                  className="group flex items-baseline gap-5 border-b border-black/10 py-4"
                >
                  <span className="text-[11px] text-black/40" style={{ fontFamily: mono }}>
                    {n}
                  </span>
                  <span
                    className="text-[clamp(1.4rem,2.2vw,1.9rem)] leading-tight transition-transform duration-300 group-hover:translate-x-1.5"
                    style={{ fontFamily: serif, color: hover === i ? signal : ink }}
                  >
                    {label}
                  </span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <motion.a
                href={URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-[12px] uppercase tracking-[0.16em] text-white"
                style={{ background: ink, fontFamily: mono }}
              >
                Play a round <span aria-hidden>↗</span>
              </motion.a>
              <span className="text-[11px] text-black/45" style={{ fontFamily: mono }}>
                {stack.join(" · ")}
              </span>
            </div>
          </div>
        </div>

        {/* Browser window */}
        <div className="mx-auto mt-12 max-w-[1040px]" style={{ perspective: 1400 }}>
          <motion.a
            ref={frameRef}
            href={URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Threatle"
            style={{ rotateX, scale, y, transformOrigin: "50% 100%" }}
            className="group block overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_50px_100px_-40px_rgba(15,17,21,0.55)]"
          >
            <div className="flex items-center gap-3 border-b border-black/10 bg-[#F6F7F4] px-4 py-3">
              <div className="flex gap-1.5">
                {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                  <span key={c} className="h-3 w-3 rounded-full" style={{ background: c }} />
                ))}
              </div>
              <div
                className="mx-auto flex w-full max-w-md items-center justify-center gap-2 rounded-lg bg-white px-3 py-1.5 text-[12px] text-black/60 ring-1 ring-black/5"
                style={{ fontFamily: mono }}
              >
                <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden>
                  <rect x="1" y="5" width="8" height="6.5" rx="1.2" fill="currentColor" />
                  <path d="M3 5V3.5a2 2 0 0 1 4 0V5" stroke="currentColor" fill="none" strokeWidth="1.3" />
                </svg>
                threatle.com
              </div>
              <span className="hidden w-[52px] sm:block" />
            </div>
            <div className="relative overflow-hidden">
              <img
                src="/img/threatle.jpg"
                alt="Threatle home page"
                className="block w-full transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                draggable={false}
              />
              <span
                className="pointer-events-none absolute bottom-5 right-5 rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: signal, fontFamily: mono }}
              >
                Open threatle.com ↗
              </span>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
