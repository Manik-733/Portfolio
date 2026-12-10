import React, { useEffect, useState } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { mono, serif, signal } from "./tokens.js";
import { TitleText, SubText } from "./Type.jsx";
import FixStory from "./FixStory.jsx";

const SEARCH =
  "https://api.github.com/search/issues?q=repo:fleetdm/fleet+author:Manik-733+type:pr+is:merged&sort=created&order=desc&per_page=30";
const ALL_MERGED =
  "https://github.com/fleetdm/fleet/pulls?q=is%3Apr+author%3AManik-733+is%3Amerged";

// Shown until (or if) the live GitHub request fails.
const fallback = [
  [60925, "2026-12-07", "Match the Live Server VS Code extension to the ritwickdey:live_server CPE"],
  [60758, "2026-12-04", "Match Homebrew openvpn to the openvpn:openvpn CPE"],
  [60010, "2026-12-03", "Add macOS reports for unsigned processes and launch agents in user-writable folders"],
  [59659, "2026-11-23", "Fix report platforms that don't match their osquery tables"],
  [59363, "2026-11-23", "Fix garbled Windows paths in four MITRE report descriptions"],
  [58222, "2026-11-11", 'Fix "Get local administrator accounts on macOS" report returning all users'],
  [56648, "2026-11-03", "Document the 100 KB size limit for custom software icons"],
  [56486, "2026-10-27", 'Fix relative paths in GitOps "Separate file" examples'],
].map(([number, date, title]) => ({ number, date, title }));

const HIGHLIGHT = 58222;

function fmt(date) {
  return new Date(date + "T12:00:00").toLocaleDateString("en-CA", {
    month: "short",
    day: "numeric",
  });
}

function shortHash(n) {
  return ((n * 2654435761) >>> 0).toString(16).slice(0, 7);
}

function Count({ to }) {
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => Math.round(v).toString());
  const [shown, setShown] = useState("0");
  useEffect(() => text.on("change", setShown), [text]);
  useEffect(() => {
    const c = animate(mv, to, { duration: 1.2, ease: [0.22, 1, 0.36, 1] });
    return () => c.stop();
  }, [to, mv]);
  return <>{shown}</>;
}

const ROW = 76;

// Only the newest few PRs are drawn, so the section stays the same height as more merge.
const SHOWN = 6;

function Row({ pr, i, last }) {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const [hover, setHover] = useState(false);
  const star = pr.number === HIGHLIGHT;

  // Branch leaves main lower down and merges back in at the node.
  const branch = `M 18 ${ROW} C 18 ${ROW - 18}, 46 ${ROW - 22}, 46 ${ROW / 2} C 46 ${ROW / 2 - 14}, 18 ${ROW / 2 - 10}, 18 ${ROW / 2 - 22}`;

  return (
    <motion.a
      ref={ref}
      href={`https://github.com/fleetdm/fleet/pull/${pr.number}`}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      className="group relative grid grid-cols-[64px_1fr] items-start outline-none"
      style={{ height: ROW }}
    >
      <svg width="64" height={ROW} className="overflow-visible">
        {/* main line */}
        <motion.line
          x1="18"
          x2="18"
          y1="0"
          y2={last ? ROW + 14 : ROW}
          stroke="#0F1115"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: inView ? 1 : 0 }}
          transition={{ duration: 0.5, delay: i * 0.06 }}
        />
        {/* PR branch */}
        <motion.path
          d={branch}
          fill="none"
          stroke={signal}
          strokeWidth={hover ? 3 : 2}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: inView ? 1 : 0 }}
          transition={{ duration: 0.7, delay: 0.15 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.circle
          cx="46"
          cy={ROW / 2}
          r="3.5"
          fill={signal}
          initial={{ scale: 0 }}
          animate={{ scale: inView ? 1 : 0 }}
          transition={{ delay: 0.45 + i * 0.06 }}
        />
        {/* merge node */}
        <motion.circle
          cx="18"
          cy={ROW / 2 - 22}
          r={hover ? 7 : 5.5}
          fill="#ECEEEA"
          stroke="#0F1115"
          strokeWidth="2"
          initial={{ scale: 0 }}
          animate={{ scale: inView ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 15, delay: 0.55 + i * 0.06 }}
        />
      </svg>

      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -10 }}
        transition={{ duration: 0.5, delay: 0.35 + i * 0.06 }}
        className="flex min-w-0 items-baseline gap-4 pt-[3px]"
      >
        <span
          className="hidden w-16 shrink-0 text-[11px] text-black/40 sm:block"
          style={{ fontFamily: mono }}
        >
          {shortHash(pr.number)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="line-clamp-2 text-[15px] leading-snug sm:line-clamp-1 sm:text-[17px] transition-transform duration-300 group-hover:translate-x-1">
            {star && (
              <span
                className="mr-2 rounded-full px-2 py-0.5 align-middle text-[10px] uppercase tracking-[0.14em] text-white"
                style={{ background: signal, fontFamily: mono }}
              >
                Highlight
              </span>
            )}
            {pr.title}
          </span>
        </span>
        <span
          className="shrink-0 text-[11px] uppercase tracking-[0.12em] text-black/45"
          style={{ fontFamily: mono }}
        >
          <span className="transition-colors group-hover:text-black">#{pr.number}</span>
          <span className="hidden sm:inline"> · {fmt(pr.date)}</span>
          <span className="ml-1 inline-block opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100">
            ↗
          </span>
        </span>
      </motion.div>
    </motion.a>
  );
}

export default function GitGraph() {
  const [prs, setPrs] = useState(fallback);
  const [total, setTotal] = useState(fallback.length);
  const [live, setLive] = useState(false);
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    let cancelled = false;
    fetch(SEARCH)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data) => {
        if (cancelled || !data.items?.length) return;
        setPrs(
          data.items.map((it) => ({
            number: it.number,
            title: it.title,
            date: (it.pull_request?.merged_at || it.closed_at).slice(0, 10),
          }))
        );
        setTotal(data.total_count);
        setLive(true);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="open-source" className="px-5 py-20 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div>
            <p
              className="text-[11px] uppercase tracking-[0.2em] text-black/50"
              style={{ fontFamily: mono }}
            >
              03 · Open source
            </p>
            <h2
              className="mt-4 flex items-center gap-5 text-[clamp(4rem,10vw,8.5rem)] leading-[0.85] tracking-[-0.02em]"
              style={{ fontFamily: serif }}
            >
              <img
                src="/img/fleet.png"
                alt=""
                className="h-[0.8em] w-[0.8em] rounded-[0.18em] border border-black/10 bg-white object-contain"
                draggable={false}
              />
              <TitleText>Fleet</TitleText>
            </h2>
            <p
              className="mt-3 text-[clamp(1.4rem,2.6vw,2rem)] italic leading-tight text-black/55"
              style={{ fontFamily: serif }}
            >
              <SubText>contributor to their open-source security repo.</SubText>
            </p>
          </div>

          <div ref={ref} className="self-end lg:justify-self-end lg:text-right">
            <p
              className="text-[clamp(4rem,8vw,6.5rem)] leading-none"
              style={{ fontFamily: serif, color: signal }}
            >
              {inView ? <Count to={total} /> : 0}
            </p>
            <p
              className="mt-2 text-[11px] uppercase tracking-[0.2em] text-black/50"
              style={{ fontFamily: mono }}
            >
              Merged PRs ·{" "}
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: live ? "#16a34a" : "rgba(0,0,0,0.25)" }}
                />
                {live ? "Live from GitHub" : "Cached"}
              </span>
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-[1000px]">
          <FixStory />

          <p
            className="mb-2 text-[11px] uppercase tracking-[0.2em] text-black/50"
            style={{ fontFamily: mono }}
          >
            Latest merges
          </p>
          <p
            className="mb-6 truncate text-[12px] text-black/45"
            style={{ fontFamily: mono }}
          >
            <span style={{ color: signal }}>$</span> git log --merges
            --author=Manik-733 fleetdm/fleet
          </p>

          <div>
            {prs.slice(0, SHOWN).map((pr, i, arr) => (
              <Row key={pr.number} pr={pr} i={i % 3} last={i === arr.length - 1} />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <span className="text-[11px] uppercase tracking-[0.16em] text-black/45" style={{ fontFamily: mono }}>
              {prs.length > SHOWN ? `Latest ${SHOWN} of ${total ?? prs.length}` : ""}
            </span>
            <a
              href={ALL_MERGED}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.16em]"
              style={{ fontFamily: mono }}
            >
              <span className="border-b border-black/30 pb-0.5 transition-colors group-hover:border-black">
                All merged PRs on GitHub
              </span>
              <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                ↗
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
