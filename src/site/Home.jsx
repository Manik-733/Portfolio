import React, { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MotionConfig } from "motion/react";
import BadgeHero from "./BadgeHero.jsx";
import Receipts from "./Receipts.jsx";
import GitGraph from "./GitGraph.jsx";
import Folders from "./Folders.jsx";
import Threatle from "./Threatle.jsx";
import Keycaps from "./Keycaps.jsx";
import { GivingBack, Contact } from "./Closing.jsx";
import NotebookPopdown from "./Notebook.jsx";
import Mascot from "./Mascot.jsx";
import { ink, paper, sans, mono } from "./tokens.js";

// The home page. At /blog it opens with the notebook already open.
export default function Home({ notebook = false }) {
  const navigate = useNavigate();
  const [nbOpen, setNbOpen] = useState(notebook);
  useEffect(() => setNbOpen(notebook), [notebook]);
  useEffect(() => {
    document.title = "Manik Singh | Software, Security & Support";
  }, []);
  const closeNb = useCallback(() => {
    setNbOpen(false);
    if (notebook) navigate("/", { replace: true });
  }, [notebook, navigate]);
  const nbButton = useRef(null);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-screen antialiased"
        style={{ background: paper, color: ink, fontFamily: sans }}
      >
        {/* Minimal top bar */}
        <header className="fixed inset-x-0 top-0 z-[70] border-b border-black/5 bg-[#ECEEEA]/80 backdrop-blur-md">
          <div
            className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-5 text-[11px] uppercase tracking-[0.18em] sm:px-10"
            style={{ fontFamily: mono }}
          >
            <a href="#hero" className="whitespace-nowrap">Manik Singh</a>
            <div className="flex items-center gap-5 sm:gap-8">
              <nav className="hidden gap-5 sm:flex sm:gap-8">
                <a href="#hero" className="hover:underline underline-offset-4">Badge</a>
                <a href="#experience" className="hover:underline underline-offset-4">Experience</a>
                <a href="#open-source" className="hover:underline underline-offset-4">Fleet</a>
                <a href="#threatle" className="hover:underline underline-offset-4">Threatle</a>
                <a href="#projects" className="hover:underline underline-offset-4">Projects</a>
                <a href="#contact" className="hover:underline underline-offset-4">Contact</a>
              </nav>
              <button
                ref={nbButton}
                onClick={() => setNbOpen((o) => !o)}
                aria-expanded={nbOpen}
                className={`uppercase tracking-[0.18em] underline-offset-4 hover:underline ${nbOpen ? "underline" : ""}`}
              >
                Notebook
              </button>
            </div>
          </div>
        </header>

        <BadgeHero />
        <Receipts />
        <GitGraph />
        <Threatle />
        <Folders />
        <Keycaps />
        <GivingBack />
        <Contact />

        <NotebookPopdown open={nbOpen} onClose={closeNb} />
        <Mascot anchorRef={nbButton} onOpen={() => setNbOpen(true)} suppressed={nbOpen || notebook} />

        <footer
          className="px-5 py-16 text-center text-[11px] uppercase tracking-[0.18em] text-black/40"
          style={{ fontFamily: mono }}
        >
          © {new Date().getFullYear()} Manik Singh
        </footer>
      </div>
    </MotionConfig>
  );
}
