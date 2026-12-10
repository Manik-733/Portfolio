import React, { useEffect, useLayoutEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ink, signal } from "./tokens.js";

const W = 104; // rendered width of the character, px
const HOLD_MS = 2600; // how long it stays out, looking around
const SEEN_KEY = "notebook-peek-seen"; // peeks once per visit

const skin = "#F2C7A5";
const navy = "#1F2A44";
const red = "#E5484D";

// Looks left, then right, then back to centre while it is out.
const look = {
  animate: { x: [0, 0, -4.5, -4.5, 4.5, 4.5, 0] },
  transition: { duration: 2.3, delay: 0.55, times: [0, 0.08, 0.22, 0.45, 0.6, 0.85, 1], ease: "easeInOut" },
};

// An original character (knit cap, striped shirt, red neckerchief), drawn
// head and shoulders, holding a notebook. The whole drawing is flipped so it
// peeks down from under the nav bar head-first, like hanging off a ledge.
function Character() {
  return (
    <svg viewBox="0 0 140 150" className="block h-auto w-full overflow-visible" aria-hidden="true">
      <defs>
        <clipPath id="peek-shirt">
          <path d="M18 150 Q20 112 70 106 Q120 112 122 150 Z" />
        </clipPath>
      </defs>
      <g transform="rotate(180 70 75)">
        {/* shoulders, striped */}
        <path d="M18 150 Q20 112 70 106 Q120 112 122 150 Z" fill="#FBFBF8" stroke={ink} strokeWidth="2.8" strokeLinejoin="round" />
        <g clipPath="url(#peek-shirt)">
          {[118, 130, 142].map((y) => (
            <rect key={y} x="10" y={y} width="120" height="5.5" fill={navy} />
          ))}
        </g>
        <path d="M52 106 Q70 116 88 106 L78 126 L70 119 L62 126 Z" fill={red} stroke={ink} strokeWidth="2.4" strokeLinejoin="round" />

        {/* notebook held up in front, both hands on it */}
        <g transform="rotate(-6 70 128)">
          <rect x="38" y="108" width="64" height="40" rx="5" fill={signal} stroke={ink} strokeWidth="2.8" />
          <rect x="48" y="114" width="46" height="28" rx="2" fill="#FBFBF8" />
          <line x1="52" y1="122" x2="90" y2="122" stroke={signal} strokeOpacity="0.45" strokeWidth="1.6" />
          <line x1="52" y1="128" x2="90" y2="128" stroke={signal} strokeOpacity="0.45" strokeWidth="1.6" />
          <line x1="52" y1="134" x2="78" y2="134" stroke={signal} strokeOpacity="0.45" strokeWidth="1.6" />
          {[113, 121, 129, 137, 145].map((y) => (
            <circle key={y} cx="42" cy={y} r="2" fill="#ECEEEA" stroke={ink} strokeWidth="1.2" />
          ))}
        </g>
        <circle cx="38" cy="122" r="7.5" fill={skin} stroke={ink} strokeWidth="2.6" />
        <circle cx="103" cy="118" r="7.5" fill={skin} stroke={ink} strokeWidth="2.6" />

        {/* head */}
        <ellipse cx="33" cy="66" rx="7" ry="9" fill={skin} stroke={ink} strokeWidth="2.6" />
        <ellipse cx="107" cy="66" rx="7" ry="9" fill={skin} stroke={ink} strokeWidth="2.6" />
        <ellipse cx="70" cy="66" rx="37" ry="36" fill={skin} stroke={ink} strokeWidth="2.8" />

        {/* eyes: white, with pupils that glance left and right */}
        <ellipse cx="56" cy="66" rx="8" ry="9" fill="#fff" stroke={ink} strokeWidth="2" />
        <ellipse cx="84" cy="66" rx="8" ry="9" fill="#fff" stroke={ink} strokeWidth="2" />
        <motion.g {...look}>
          <circle cx="56" cy="67" r="4.2" fill={ink} />
          <circle cx="84" cy="67" r="4.2" fill={ink} />
          <circle cx="57.3" cy="65.4" r="1.3" fill="#fff" />
          <circle cx="85.3" cy="65.4" r="1.3" fill="#fff" />
        </motion.g>
        <path d="M48 53 Q56 49 64 53 M76 53 Q84 49 92 53" stroke={ink} strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <circle cx="45" cy="82" r="5" fill="#FF8FA3" opacity="0.6" />
        <circle cx="95" cy="82" r="5" fill="#FF8FA3" opacity="0.6" />
        <path d="M68 76 Q70 80 72 76" stroke={ink} strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M62 88 Q70 94 78 88" stroke={ink} strokeWidth="2.4" strokeLinecap="round" fill="none" />

        {/* knit watch cap */}
        <path d="M33 50 C 33 16 107 16 107 50 Z" fill={navy} stroke={ink} strokeWidth="2.8" strokeLinejoin="round" />
        <rect x="29" y="42" width="82" height="14" rx="6" fill={navy} stroke={ink} strokeWidth="2.8" />
        <circle cx="70" cy="16" r="6" fill={red} stroke={ink} strokeWidth="2.4" />
      </g>
    </svg>
  );
}

export default function Mascot({ anchorRef, onOpen, suppressed }) {
  const [phase, setPhase] = useState("hidden"); // hidden → out → gone
  const [pos, setPos] = useState(null);

  // Sit right under the Notebook link, starting at the bottom edge of the nav bar.
  useLayoutEffect(() => {
    const place = () => {
      const el = anchorRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const header = el.closest("header")?.getBoundingClientRect();
      const x = r.left + r.width / 2 - W / 2;
      setPos({
        left: Math.max(8, Math.min(window.innerWidth - W - 8, x)),
        top: header ? header.bottom : r.bottom + 12,
      });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [anchorRef]);

  useEffect(() => {
    if (suppressed || sessionStorage.getItem(SEEN_KEY)) return;
    const out = setTimeout(() => {
      setPhase("out");
      sessionStorage.setItem(SEEN_KEY, "1");
    }, 3000);
    const back = setTimeout(() => setPhase("gone"), 3000 + HOLD_MS + 700);
    return () => {
      clearTimeout(out);
      clearTimeout(back);
    };
  }, [suppressed]);

  useEffect(() => {
    if (suppressed && phase === "out") setPhase("gone");
  }, [suppressed, phase]);

  if (!pos) return null;

  return (
    // Clipped at the nav bar's bottom edge so it appears to come out from under it.
    <div
      className="pointer-events-none fixed z-[65] overflow-hidden"
      style={{ left: pos.left, top: pos.top, width: W, height: W * 1.15 }}
    >
      <AnimatePresence>
        {phase === "out" && (
          <motion.button
            key="peek"
            onClick={() => {
              setPhase("gone");
              onOpen();
            }}
            aria-label="Open the notebook"
            className="pointer-events-auto block w-full cursor-pointer"
            initial={{ y: "-105%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-105%", transition: { duration: 0.35, ease: [0.5, 0, 0.75, 0] } }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            <Character />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
