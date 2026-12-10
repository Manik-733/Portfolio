import React, { useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { motion, useScroll, useSpring, MotionConfig } from "motion/react";
import { Link, useParams } from "react-router-dom";
import { getAllPosts, getPostBySlug } from "../content/posts";
import { ink, paper, sans, mono, serif, signal } from "./tokens.js";

const hand = '"Caveat", cursive';

const entryNo = (slug) => Number(slug.split("-").pop());
const cleanTitle = (t) => t.replace(/^Decrypting Diaries \d+:\s*/, "");
const fmtDate = (d) =>
  new Date(`${d}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

// Every markdown element gets the site's type and spacing.
const md = {
  h1: ({ children }) => (
    <h2 className="mb-5 mt-16 text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.1]" style={{ fontFamily: serif }}>
      {children}
    </h2>
  ),
  h2: ({ children }) => (
    <h2 className="mb-5 mt-16 text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.1]" style={{ fontFamily: serif }}>
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mb-3 mt-10 text-[24px] italic leading-snug" style={{ fontFamily: serif }}>
      {children}
    </h3>
  ),
  p: ({ children }) => <p className="my-6">{children}</p>,
  a: ({ href, children }) => (
    <a
      href={href}
      className="underline decoration-[1.5px] underline-offset-[3px] transition-colors"
      style={{ textDecorationColor: `${signal}66`, color: ink }}
      onMouseEnter={(e) => (e.currentTarget.style.textDecorationColor = signal)}
      onMouseLeave={(e) => (e.currentTarget.style.textDecorationColor = `${signal}66`)}
    >
      {children}
    </a>
  ),
  strong: ({ children }) => <strong className="font-semibold text-black">{children}</strong>,
  ul: ({ children }) => <ul className="my-6 space-y-2.5 pl-1">{children}</ul>,
  ol: ({ children }) => <ol className="my-6 list-decimal space-y-2.5 pl-6 marker:text-black/40">{children}</ol>,
  li: ({ children, ...props }) =>
    props.ordered === false || props.node?.parent?.tagName !== "ol" ? (
      <li className="relative pl-6">
        <span className="absolute left-0 top-[0.72em] h-[5px] w-[5px] rounded-full" style={{ background: signal }} />
        {children}
      </li>
    ) : (
      <li className="pl-1">{children}</li>
    ),
  blockquote: ({ children }) => (
    <blockquote
      className="my-10 border-l-2 pl-6 text-[24px] italic leading-snug text-black/80"
      style={{ borderColor: signal, fontFamily: serif }}
    >
      {children}
    </blockquote>
  ),
  pre: ({ children }) => (
    <pre
      className="my-8 overflow-x-auto rounded-2xl px-5 py-4 text-[13.5px] leading-relaxed text-white/90"
      style={{ background: ink, fontFamily: mono }}
    >
      {children}
    </pre>
  ),
  code: ({ className, children }) =>
    className || String(children).includes("\n") ? (
      <code style={{ fontFamily: mono }}>{children}</code>
    ) : (
      <code
        className="rounded-md bg-black/[0.06] px-1.5 py-0.5 text-[0.86em]"
        style={{ fontFamily: mono }}
      >
        {children}
      </code>
    ),
  hr: () => <hr className="my-14 border-black/10" />,
  img: ({ src, alt }) => (
    <img src={src} alt={alt} className="my-10 w-full rounded-2xl border border-black/10" />
  ),
  table: ({ children }) => (
    <div className="my-8 overflow-x-auto">
      <table className="w-full text-left text-[15px]">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border-b border-black/20 py-2 pr-4 text-[11px] uppercase tracking-[0.14em] text-black/55" style={{ fontFamily: mono }}>
      {children}
    </th>
  ),
  td: ({ children }) => <td className="border-b border-black/10 py-2.5 pr-4">{children}</td>,
};

export default function PostReader() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);
  const all = [...getAllPosts()].sort((a, b) => entryNo(b.slug) - entryNo(a.slug));
  const idx = all.findIndex((p) => p.slug === slug);
  const newer = idx > 0 ? all[idx - 1] : null;
  const older = idx >= 0 && idx < all.length - 1 ? all[idx + 1] : null;

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  useEffect(() => {
    window.scrollTo(0, 0);
    if (post) document.title = `${cleanTitle(post.title)} · Notebook`;
  }, [slug]);

  if (!post) {
    return (
      <div className="flex min-h-screen items-center justify-center" style={{ background: paper, fontFamily: sans }}>
        <Link to="/blog" className="underline">That entry doesn't exist. Back to the notebook</Link>
      </div>
    );
  }

  // Drop the "by Manik Singh" byline line; the header already says it.
  const body = post.content.replace(/^\s*_by \[Manik Singh\]\(\/\)_\s*$/m, "");

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen" style={{ background: paper, color: ink, fontFamily: sans }}>
        {/* reading progress */}
        <motion.div
          className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left"
          style={{ scaleX: progress, background: signal }}
        />

        <header className="fixed inset-x-0 top-0 z-40 border-b border-black/5 bg-[#ECEEEA]/80 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-10">
            <Link
              to="/blog"
              className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em]"
              style={{ fontFamily: mono }}
            >
              <span className="transition-transform group-hover:-translate-x-1">←</span> Notebook
            </Link>
            <Link to="/" className="whitespace-nowrap text-[11px] uppercase tracking-[0.2em]" style={{ fontFamily: mono }}>
              Manik Singh
            </Link>
          </div>
        </header>

        <article className="px-5 pb-24 pt-32 sm:px-10 sm:pt-40">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-[920px]"
          >
            <p className="text-[11px] uppercase tracking-[0.2em] text-black/50" style={{ fontFamily: mono }}>
              Decrypting Diaries · Entry No. {String(entryNo(post.slug)).padStart(2, "0")}
            </p>
            <h1
              className="mt-5 text-[clamp(2.8rem,7vw,5.6rem)] leading-[0.95] tracking-[-0.02em]"
              style={{ fontFamily: serif }}
            >
              {cleanTitle(post.title)}
            </h1>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-black/10 py-4">
              <span className="text-[24px] leading-none text-black/70" style={{ fontFamily: hand }}>
                {fmtDate(post.date)}
              </span>
              <span className="text-[11px] uppercase tracking-[0.16em] text-black/45" style={{ fontFamily: mono }}>
                {post.readTime} read
              </span>
              <span className="text-[11px] uppercase tracking-[0.16em] text-black/45" style={{ fontFamily: mono }}>
                By Manik Singh
              </span>
              <span className="flex gap-3 sm:ml-auto">
                {(post.tags || []).map((t) => (
                  <span key={t} className="text-[22px] leading-none" style={{ fontFamily: hand, color: signal }}>
                    #{t}
                  </span>
                ))}
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="mx-auto mt-10 max-w-[680px] text-[17.5px] leading-[1.75] text-black/75 sm:text-[18.5px]"
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={md}>
              {body}
            </ReactMarkdown>
          </motion.div>

          {/* next / previous entries */}
          <nav className="mx-auto mt-24 grid max-w-[920px] gap-4 sm:grid-cols-2">
            {[
              { p: older, label: "← Older entry", align: "text-left" },
              { p: newer, label: "Newer entry →", align: "sm:text-right" },
            ].map(({ p, label, align }) =>
              p ? (
                <Link
                  key={label}
                  to={`/blog/${p.slug}`}
                  className={`group rounded-3xl bg-white p-6 shadow-[0_24px_50px_-32px_rgba(15,17,21,0.5)] transition-transform hover:-translate-y-1 sm:p-8 ${align}`}
                >
                  <p className="text-[11px] uppercase tracking-[0.2em] text-black/45" style={{ fontFamily: mono }}>
                    {label}
                  </p>
                  <p className="mt-3 text-[26px] leading-[1.1]" style={{ fontFamily: serif }}>
                    {cleanTitle(p.title)}
                  </p>
                </Link>
              ) : (
                <span key={label} className="hidden sm:block" />
              )
            )}
          </nav>
        </article>
      </div>
    </MotionConfig>
  );
}
