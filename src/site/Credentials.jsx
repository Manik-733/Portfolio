import React from "react";
import { mono, serif } from "./tokens.js";
import { TitleText, SubText } from "./Type.jsx";
import CertStrip from "./Stickers.jsx";

// Certifications and education, without the skills keyboard.
export default function Credentials() {
  return (
    <section id="certifications-section" className="px-5 py-16 sm:px-10 sm:py-20">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-8">
          <p
            className="text-[11px] uppercase tracking-[0.2em] text-black/50"
            style={{ fontFamily: mono }}
          >
            06 · Certs & education
          </p>
          <h2
            className="mt-3 text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[0.9] tracking-[-0.02em]"
            style={{ fontFamily: serif }}
          >
            <TitleText>Certifications</TitleText>
          </h2>
          <p
            className="mt-2 text-[clamp(1.25rem,2vw,1.6rem)] italic leading-tight text-black/55"
            style={{ fontFamily: serif }}
          >
            <SubText>and where I study.</SubText>
          </p>
        </div>
        <CertStrip />
      </div>
    </section>
  );
}
