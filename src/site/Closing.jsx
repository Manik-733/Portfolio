import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ink, mono, serif, signal } from "./tokens.js";
import { TitleText, SubText } from "./Type.jsx";

// From the live site's Giving Back section.
const givingBack = [
  {
    org: "youCode @ UBC",
    role: "Sponsor Mentor, Representing SAP",
    when: "Apr 2026 · Vancouver",
    text: "Represented SAP as a sponsor mentor at a university hackathon, guiding student teams through technical problem-solving, project development, and implementation.",
    link: "https://ubcyoucode.com/",
  },
  {
    org: "Special Olympics Canada",
    role: "Event Team Lead",
    when: "Feb 2023 · Kamloops",
    text: "Led an event support team responsible for VIP guest assistance, venue coordination, and hospitality during the BC Special Olympics in Kamloops.",
  },
  {
    org: "Thompson Rivers University",
    role: "Student Mentor, Winter Orientation",
    when: "Dec 2022 · Kamloops",
    text: "Mentored incoming students during university orientation, assisting with campus navigation, answering questions, and supporting workshops.",
  },
];

const EMAIL = "maniksingh733@gmail.com";

export function GivingBack() {
  return (
    <section id="giving-back" className="px-5 py-16 sm:px-10 sm:py-20">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div>
            <p
              className="text-[11px] uppercase tracking-[0.2em] text-black/50"
              style={{ fontFamily: mono }}
            >
              07 · Giving back
            </p>
            <h2
              className="mt-3 text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[0.9] tracking-[-0.02em]"
              style={{ fontFamily: serif }}
            >
              <TitleText>Off the clock</TitleText>
            </h2>
          </div>
          <p className="self-end text-lg text-black/60 lg:max-w-md lg:justify-self-end">
            Outside of tech, I try to show up for the communities around me,
            whether that&apos;s helping students find their footing or helping
            an event run smoothly.
          </p>
        </div>

        <ul className="border-t border-black/15">
          {givingBack.map((g, i) => (
            <motion.li
              key={g.org}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group grid gap-3 border-b border-black/15 py-6 transition-colors hover:bg-white/50 lg:grid-cols-[1.1fr_1fr_0.5fr] lg:gap-10 lg:px-4"
            >
              <div>
                <h3 className="text-[clamp(1.8rem,3vw,2.6rem)] leading-tight" style={{ fontFamily: serif }}>
                  {g.link ? (
                    <a
                      href={g.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[var(--sig)]"
                      style={{ "--sig": signal }}
                    >
                      {g.org} <span className="text-[0.6em] align-top">↗</span>
                    </a>
                  ) : (
                    g.org
                  )}
                </h3>
                <p className="mt-1 italic text-black/60" style={{ fontFamily: serif, fontSize: 19 }}>
                  {g.role}
                </p>
              </div>
              <p className="text-[16px] leading-relaxed text-black/65">{g.text}</p>
              <p
                className="text-[11px] uppercase tracking-[0.16em] text-black/45 lg:text-right"
                style={{ fontFamily: mono }}
              >
                {g.when}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    // Clipboard can be blocked; the mailto link still works either way.
    navigator.clipboard?.writeText(EMAIL).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section id="contact" className="px-5 pb-16 pt-16 sm:px-10 sm:pt-20">
      <div
        className="mx-auto max-w-[1400px] rounded-[32px] px-6 py-16 text-white sm:px-14 sm:py-24"
        style={{ background: ink }}
      >
        <p className="text-[11px] uppercase tracking-[0.2em] text-white/45" style={{ fontFamily: mono }}>
          08 · Contact
        </p>
        <h2
          className="mt-5 text-[clamp(3.6rem,11vw,10rem)] leading-[0.85] tracking-[-0.02em]"
          style={{ fontFamily: serif }}
        >
          <TitleText>Let&apos;s talk.</TitleText>
        </h2>
        <p className="mt-6 max-w-xl text-lg text-white/60">
          Have a role, a project or a question? Email is the fastest way to
          reach me.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3" style={{ fontFamily: mono }}>
          <motion.button
            onClick={copy}
            whileTap={{ scale: 0.97 }}
            className="relative inline-flex h-12 items-center gap-3 overflow-hidden rounded-full bg-white pl-5 pr-4 text-[13px] text-black"
          >
            <span>{EMAIL}</span>
            <span className="relative grid h-7 min-w-[64px] place-items-center rounded-full px-2 text-[10px] uppercase tracking-[0.14em] text-white" style={{ background: copied ? "#16a34a" : signal }}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? "y" : "n"}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  {copied ? "Copied" : "Copy"}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.button>
          {[
            ["Email", `mailto:${EMAIL}`],
            ["GitHub", "https://github.com/Manik-733"],
            ["LinkedIn", "https://ca.linkedin.com/in/manik-singh-62b236298/"],
          ].map(([label, href]) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 px-5 text-[12px] uppercase tracking-[0.16em] text-white/85 transition-colors hover:border-white hover:text-white"
            >
              {label} <span aria-hidden>↗</span>
            </motion.a>
          ))}
        </div>

        <div
          className="mt-20 flex flex-wrap justify-between gap-4 border-t border-white/10 pt-6 text-[11px] uppercase tracking-[0.16em] text-white/40"
          style={{ fontFamily: mono }}
        >
          <span>© 2026 Manik Singh</span>
          <a href="#hero" className="hover:text-white">Back to top ↑</a>
        </div>
      </div>
    </section>
  );
}
