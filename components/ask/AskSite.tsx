"use client";

/* ==================================================================
   ASK + WHATSAPP (Ngwasheng Dental)
   ------------------------------------------------------------------
   The button is the tooth from the logo, peeking over the bottom of the
   screen with its sage N stripe. It blinks, looks at its speech bubble
   and offers "Ask Ngwasheng", then a green WhatsApp bubble.

   The logic is in AskWidget.tsx, the answers in answers.ts and the
   look in ask.css (THEME). Only the words and the button live here.
   ================================================================== */

import { Mark, NTOOTH } from "@/components/ui/brand/Logo";
import AskWidget, { WaGlyph, type AskConfig, type AskLang } from "./AskWidget";
import "./ask.css";

function Launcher({ lang }: { lang: AskLang }) {
  return (
    <span className="ng-peek">
      <span className="ng-say">
        <b>{lang === "af" ? "Vra Ngwasheng" : "Ask Ngwasheng"}</b>
        <b className="wa">
          <WaGlyph />
          WhatsApp
        </b>
      </span>
      <svg className="ng-tooth" viewBox="22 4 76 80" aria-hidden="true">
        <path d={NTOOTH} fill="#ffffff" />
        <path d="M42 66 L52 84" stroke="var(--accent)" strokeWidth="7" strokeLinecap="round" />
        <path d={NTOOTH} fill="none" stroke="var(--brand)" strokeWidth="5" strokeLinejoin="round" />
        <g className="ng-eyes">
          <ellipse cx="49" cy="42" rx="4.6" ry="6.4" />
          <ellipse cx="71" cy="42" rx="4.6" ry="6.4" />
        </g>
        <path className="ng-grin" d="M52 56 Q60 64 68 56" />
      </svg>
    </span>
  );
}

const CONFIG: AskConfig = {
  id: "ng",
  mark: <Mark />,
  en: {
    assistant: "Ask Ngwasheng",
    greet: "Hello! I'm the Ngwasheng tooth. Ask me about our hours, where we are or a treatment.",
    quick: ["When are you open?", "What should I bring?"],
  },
  af: {
    assistant: "Vra Ngwasheng",
    greet: "Hallo! Ek is die Ngwasheng-tand. Vra my oor ons ure, waar ons is of 'n behandeling.",
    quick: ["Wanneer is julle oop?", "Wat moet ek saambring?"],
  },
  launcher: ({ lang }) => <Launcher lang={lang} />,
};

export default function AskSite() {
  return <AskWidget config={CONFIG} />;
}
