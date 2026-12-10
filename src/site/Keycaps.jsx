import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { mono, serif, signal } from "./tokens.js";
import { TitleText, SubText } from "./Type.jsx";
import CertStrip from "./Stickers.jsx";

// Skills from the live site, regrouped so software and security sit side by side.
const rows = [
  { label: "Lang", items: ["Python", "TypeScript", "JavaScript", "SQL", "Java", "Bash", "PowerShell"] },
  { label: "Build", items: ["React", "Next.js", "Node.js", "Express", "Flask", "REST APIs", "Git"] },
  { label: "Cloud", items: ["AWS", "Azure", "Supabase", "PostgreSQL", "Linux", "Windows Server"] },
  { label: "Identity", items: ["Okta", "Entra ID", "AWS IAM", "SSO / SAML", "OAuth / OIDC", "MFA", "RBAC"] },
  { label: "Secure", items: ["SentinelOne", "Log analysis", "Wireshark", "SPF · DKIM · DMARC", "Intune", "Jamf"] },
];

function Key({ children, wide, accent, pressed, onPress }) {
  return (
    <motion.button
      onPointerDown={onPress}
      animate={{ y: pressed ? 4 : 0 }}
      whileHover={{ y: 2 }}
      whileTap={{ y: 5 }}
      transition={{ type: "spring", stiffness: 700, damping: 25 }}
      className={`relative shrink-0 rounded-[10px] text-left outline-none focus-visible:ring-2 ${
        wide ? "w-full sm:w-[128px]" : ""
      }`}
      style={{
        background: accent ? "#1B1E24" : "#C7CBC2",
        paddingBottom: 5,
      }}
    >
      <span
        className="block rounded-[9px] px-3.5 pb-3 pt-2 text-[12.5px] sm:px-5 sm:pb-4 sm:pt-2.5 sm:text-[15px]"
        style={{
          fontFamily: mono,
          background: accent
            ? pressed
              ? signal
              : "#0F1115"
            : pressed
            ? "#DCE3FF"
            : "#F7F8F5",
          color: accent ? "#fff" : "#0F1115",
          boxShadow: accent
            ? "inset 0 1px 0 rgba(255,255,255,0.08)"
            : "inset 0 1px 0 #fff, inset 0 -2px 0 rgba(0,0,0,0.05)",
          transition: "background 0.15s",
        }}
      >
        {wide && (
          <span className="mb-3 block text-[9px] uppercase tracking-[0.2em] opacity-50">
            ⌥
          </span>
        )}
        <span className={wide ? "text-[11px] uppercase tracking-[0.16em]" : ""}>{children}</span>
      </span>
    </motion.button>
  );
}

export default function Keycaps() {
  const [lit, setLit] = useState(null); // row index lit by its modifier key
  const [tap, setTap] = useState(null); // last key tapped

  useEffect(() => {
    if (!tap) return;
    const t = setTimeout(() => setTap(null), 180);
    return () => clearTimeout(t);
  }, [tap]);

  return (
    <section id="skills" className="px-5 py-16 sm:px-10 sm:py-20">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-8 grid gap-4 lg:grid-cols-[1fr_1fr]">
          <div>
            <p
              className="text-[11px] uppercase tracking-[0.2em] text-black/50"
              style={{ fontFamily: mono }}
            >
              06 · Skills, certs & education
            </p>
            <h2
              className="mt-3 text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[0.9] tracking-[-0.02em]"
              style={{ fontFamily: serif }}
            >
              <TitleText>Toolkit</TitleText>
            </h2>
            <p
              className="mt-2 text-[clamp(1.25rem,2vw,1.6rem)] italic leading-tight text-black/55"
              style={{ fontFamily: serif }}
            >
              <SubText>the keys I reach for.</SubText>
            </p>
          </div>
          <p className="self-end text-[15px] text-black/60 lg:max-w-md lg:justify-self-end">
            Press a dark key to light up its row.
          </p>
        </div>

        <CertStrip />

        {/* Keyboard */}
        <div
          className="rounded-[26px] p-3 sm:p-5"
          style={{
            background: "#D5D8D0",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.6), 0 30px 60px -36px rgba(15,17,21,0.55)",
          }}
        >
          <div className="space-y-5 overflow-x-auto [scrollbar-width:none] sm:space-y-3">
            {rows.map((row, ri) => (
              <motion.div
                key={row.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ri * 0.06 }}
                className="flex flex-wrap gap-2 sm:flex-nowrap sm:gap-3 sm:pl-[var(--pl)]"
                style={{ "--pl": `${ri * 10}px` }}
              >
                <Key
                  wide
                  accent
                  pressed={lit === ri}
                  onPress={() => setLit((l) => (l === ri ? null : ri))}
                >
                  {row.label}
                </Key>
                {row.items.map((item) => (
                  <Key
                    key={item}
                    pressed={lit === ri || tap === item}
                    onPress={() => setTap(item)}
                  >
                    {item}
                  </Key>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
