import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { ink, mono, paper, serif, signal } from "./tokens.js";
import { TitleText, SubText } from "./Type.jsx";

const STRAP = 230; // resting strap length in px
const CARD_W = 264;

// Deterministic "barcode" so it doesn't change between renders.
const bars = Array.from({ length: 26 },(_, i) => ((i * 7 + 3) % 5) + 1);

function Badge() {
  return (
    <div
      className="relative overflow-hidden rounded-[18px] border border-black/10 bg-white shadow-[0_30px_60px_-20px_rgba(15,17,21,0.35)]"
      style={{ width: CARD_W }}
    >
      {/* Slot hole for the clip */}
      <div
        className="absolute left-1/2 top-2.5 z-10 h-2.5 w-12 -translate-x-1/2 rounded-full"
        style={{ background: paper, boxShadow: "inset 0 1px 2px rgba(0,0,0,0.25)" }}
      />

      <div
        className="flex items-end justify-between px-5 pb-3 pt-8 text-[10px] uppercase tracking-[0.2em] text-white"
        style={{ background: signal, fontFamily: mono }}
      >
        <span>Access pass</span>
        <span>Class of 2027</span>
      </div>

      <div className="px-5 pb-5 pt-5">
        <div className="flex items-start gap-4">
          <img
            src="/pic1.jpg"
            alt="Manik Singh"
            draggable={false}
            className="h-[92px] w-[78px] rounded-md border border-black/10 object-cover grayscale"
          />
          <div className="min-w-0 pt-1">
            <p
              className="text-[30px] leading-[0.95]"
              style={{ fontFamily: serif }}
            >
              Manik
              <br />
              <span className="italic">Singh</span>
            </p>
            <p
              className="mt-2 text-[10px] uppercase tracking-[0.14em] text-black/55"
              style={{ fontFamily: mono }}
            >
              Computing Science · TRU
            </p>
          </div>
        </div>

        <p
          className="mt-5 text-[9px] uppercase tracking-[0.22em] text-black/45"
          style={{ fontFamily: mono }}
        >
          Clearance
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {["Software", "Security", "Support"].map((c) => (
            <span
              key={c}
              className="rounded-full border border-black/80 px-2.5 py-0.5 text-[11px]"
              style={{ fontFamily: mono }}
            >
              {c}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-end justify-between border-t border-dashed border-black/20 pt-4">
          <div className="flex h-8 items-stretch gap-[2px]">
            {bars.map((w, i) => (
              <span key={i} style={{ width: w, background: ink }} />
            ))}
          </div>
          <span
            className="text-[10px] tracking-[0.12em] text-black/50"
            style={{ fontFamily: mono }}
          >
            MS-2027
          </span>
        </div>
      </div>
    </div>
  );
}

function Lanyard({ onFirstGrab }) {
  const stageRef = useRef(null);
  const [cx, setCx] = useState(0);

  useLayoutEffect(() => {
    const measure = () => setCx((stageRef.current?.offsetWidth || 0) / 2);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Badge offset from its resting spot.
  const x = useMotionValue(0);
  const y = useMotionValue(-520);

  // Hang along the strap, plus a little swing from how fast it moves.
  const vx = useVelocity(x);
  const hang = useTransform([x, y], ([lx, ly]) => (-Math.atan2(lx, STRAP + ly) * 180) / Math.PI);
  const swing = useTransform(vx, [-2000, 0, 2000], [18, 0, -18]);
  const rotateRaw = useTransform([hang, swing], ([h, s]) => h + s);
  const rotate = useSpring(rotateRaw, { stiffness: 140, damping: 9, mass: 0.8 });

  // Strap from the anchor to the clip. It starts well above the stage so it
  // runs off the top of the page.
  const cxMV = useMotionValue(0);
  useEffect(() => cxMV.set(cx), [cx, cxMV]);
  const d = useTransform(
    [cxMV, x, y],
    ([c, lx, ly]) => `M ${c} -260 L ${c + lx} ${STRAP + ly}`
  );

  // Drop in on load.
  useEffect(() => {
    const c = animate(y, 0, { type: "spring", stiffness: 90, damping: 9, delay: 0.3 });
    return () => c.stop();
  }, [y]);

  const springBack = () => {
    animate(x, 0, { type: "spring", stiffness: 120, damping: 7 });
    animate(y, 0, { type: "spring", stiffness: 120, damping: 8 });
  };

  return (
    <div ref={stageRef} className="relative h-[680px] w-full select-none overflow-hidden sm:h-[720px] lg:overflow-visible">
      <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <motion.path id="strap-path" d={d} />
        </defs>
        <motion.path d={d} stroke={signal} strokeWidth="18" strokeLinecap="round" fill="none" />
        <text
          fontFamily={mono}
          fontSize="9"
          letterSpacing="2.5"
          fill="white"
          dominantBaseline="middle"
        >
          <textPath href="#strap-path" startOffset="8%">
            SOFTWARE · SECURITY · SUPPORT · SOFTWARE · SECURITY · SUPPORT ·
          </textPath>
        </text>
      </svg>

      <motion.div
        drag
        dragMomentum={false}
        onDragStart={onFirstGrab}
        onDragEnd={springBack}
        whileTap={{ cursor: "grabbing" }}
        className="absolute cursor-grab touch-none"
        style={{
          left: cx - CARD_W / 2,
          top: STRAP,
          x,
          y,
          rotate,
          transformOrigin: "50% 0%",
        }}
      >
        {/* Metal clip */}
        <div className="absolute -top-4 left-1/2 z-20 h-7 w-6 -translate-x-1/2 rounded-md border border-black/20 bg-gradient-to-b from-zinc-200 to-zinc-400 shadow" />
        <Badge />
      </motion.div>
    </div>
  );
}

const ease = [0.22, 1, 0.36, 1];

function Rise({ children, delay = 0, className = "" }) {
  return (
    <span className={`-mb-[0.2em] block overflow-hidden pb-[0.2em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function BadgeHero() {
  const [grabbed, setGrabbed] = useState(false);

  return (
    <section id="hero" className="relative overflow-hidden px-5 pt-24 sm:px-10 sm:pt-28">
      <div className="mx-auto grid max-w-[1400px] items-start gap-4 lg:grid-cols-[1.25fr_1fr]">
        <div className="pt-10 lg:pt-24">
          <Rise delay={0.05}>
            <span
              className="text-[11px] uppercase tracking-[0.2em] text-black/50"
              style={{ fontFamily: mono }}
            >
              Software · Security · Support
            </span>
          </Rise>

          <h1
            className="mt-6 text-[clamp(4.5rem,13vw,11.5rem)] leading-[0.86] tracking-[-0.02em]"
            style={{ fontFamily: serif }}
          >
            <Rise delay={0.12}>
              <TitleText>Manik</TitleText>
            </Rise>
            <Rise delay={0.22}>
              <SubText>Singh</SubText>
            </Rise>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.55 }}
            className="mt-8 max-w-[34rem] text-lg leading-relaxed text-black/70 sm:text-xl"
          >
            Final-year Computing Science student at Thompson Rivers University.
            I contribute to Fleet&apos;s open-source security repo, built
            Threatle, and worked as a Support Engineer Intern at SAP.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-[12px] uppercase tracking-[0.16em]"
            style={{ fontFamily: mono }}
          >
            {[
              ["GitHub", "https://github.com/Manik-733"],
              ["LinkedIn", "https://ca.linkedin.com/in/manik-singh-62b236298/"],
              ["Email", "mailto:maniksingh733@gmail.com"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1"
              >
                <span className="bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]"
                  style={{ backgroundImage: `linear-gradient(${ink}, ${ink})` }}
                >
                  {label}
                </span>
                <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
              </a>
            ))}
          </motion.div>
        </div>

        <div className="relative">
          <Lanyard onFirstGrab={() => setGrabbed(true)} />
          <motion.p
            animate={{ opacity: grabbed ? 0 : 1 }}
            className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] uppercase tracking-[0.2em] text-black/45"
            style={{ fontFamily: mono }}
          >
            ↑ Grab the badge
          </motion.p>
        </div>
      </div>
    </section>
  );
}
