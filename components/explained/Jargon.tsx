"use client";

/* ==================================================================
   WORDS YOU'LL HEAR (explained page)
   ------------------------------------------------------------------
   <Jargon />  id="words"

   One paragraph, set large, written the way a dentist talks in the
   chair, with the dental words underlined in sage. Tap or hover a word
   and its plain meaning opens in the panel beside the paragraph (below
   it on phones). The point of the section is the practice's point:
   nothing said in the chair should stay a mystery.
   ================================================================== */

import { useState } from "react";
import Reveal from "@/components/ui/reveal/Reveal";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const WORDS: Record<string, string> = {
  plaque: "The soft, sticky film of bacteria that builds up on teeth every day. Brushing removes it.",
  tartar: "Plaque that has hardened. Brushing can't shift it; a scale and polish can.",
  enamel: "The hard outer layer of the tooth. It doesn't grow back.",
  cavity: "A hole where decay has eaten through the enamel. A small one may be repaired with a filling.",
  nerve: "The soft living centre of the tooth. When it is infected, the dentist may discuss a root canal treatment.",
  crown: "A cap made to fit over a weak or broken tooth, to cover and support it.",
  "X-ray": "A picture of what's between and under the teeth, where the eye can't see.",
};
const TEXT: (string | { w: keyof typeof WORDS })[] = [
  "The dentist may look for ",
  { w: "plaque" },
  " and ",
  { w: "tartar" },
  " along the gums, check the ",
  { w: "enamel" },
  " for any ",
  { w: "cavity" },
  ", and take an ",
  { w: "X-ray" },
  " if something needs a closer look. If decay has reached the ",
  { w: "nerve" },
  ", you may talk about a root canal treatment, and perhaps a ",
  { w: "crown" },
  " to protect it.",
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Jargon() {
  const [w, setW] = useState<keyof typeof WORDS>("plaque");
  return (
    <Reveal id="words" labelledBy="words-h" className="bg-surface py-section">
      <div className="wrap">
        <h2 id="words-h" className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          Words you&rsquo;ll hear in the chair
        </h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-start lg:gap-16">
          <p data-up className="text-[clamp(1.35rem,2.3vw,1.95rem)] leading-[1.6]">
            {TEXT.map((part, i) =>
              typeof part === "string" ? (
                <span key={i}>{part}</span>
              ) : (
                <button key={i} type="button" aria-pressed={w === part.w} onClick={() => setW(part.w)} onMouseEnter={() => setW(part.w)} onFocus={() => setW(part.w)} className={`rounded-[6px] px-1 font-semibold underline decoration-accent decoration-[3px] underline-offset-[6px] transition-colors ${w === part.w ? "bg-accent text-header-background no-underline" : "text-brand"}`}>
                  {part.w}
                </button>
              ),
            )}
          </p>
          <div data-up className="rounded-[28px] bg-white p-8 lg:sticky lg:top-28" aria-live="polite">
            <p key={w} className="[animation:ask-in_.4s_var(--motion-ease)]">
              <span className="block text-[clamp(1.8rem,3vw,2.4rem)] font-semibold tracking-[-0.02em] text-brand">{w}</span>
              <span className="mt-3 block text-[18px]">{WORDS[w]}</span>
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
