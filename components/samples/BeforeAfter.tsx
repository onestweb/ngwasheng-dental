"use client";

/* ==================================================================
   BEFORE AND AFTER
   ------------------------------------------------------------------
   <BeforeAfter />  id="before-after"

   Drag the divider to compare. The question below it changes with the
   treatment. Real cases from
   published dental articles, not patients of this practice
   (lib/samples.ts).
   ================================================================== */

import { useState } from "react";
import Compare from "@/components/ui/compare/Compare";
import Credit from "@/components/ui/compare/Credit";
import { CASES } from "@/lib/samples";

const ASKED = ["Can my own teeth be lighter?", "What goes in the gaps?", "Can a broken tooth be fixed?", "What does removing tartar change?"];

export default function BeforeAfter({ start = 0 }: { start?: number }) {
  const [on, setOn] = useState(start);

  return (
    <section id="before-after" aria-labelledby="ba-h" className="bg-surface py-section">
      <div className="wrap">
        <h2 id="ba-h" className="text-[clamp(2.6rem,6.4vw,6rem)] leading-[0.95] tracking-[-0.045em] text-brand">
          Before and after
        </h2>
        <Compare key={CASES[on].id} item={CASES[on]} className="mt-12 aspect-[4/3] rounded-media sm:aspect-[2/1]" sizes="100vw" />
        <div className="mt-9 grid gap-9 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {CASES.map((c, i) => (
              <li key={c.id}>
                <button type="button" aria-pressed={i === on} onClick={() => setOn(i)} className={`min-h-14 py-2 text-left text-[19px] leading-snug transition-colors duration-300 ${i === on ? "font-semibold text-brand" : "text-muted hover:text-foreground"}`}>
                  {ASKED[i]}
                </button>
              </li>
            ))}
          </ul>
          <div>
            <h3 className="text-[clamp(1.6rem,2.4vw,2.2rem)] tracking-[-0.03em]">{CASES[on].name}</h3>
            <p className="mt-3 text-[18px] leading-[1.55]">{CASES[on].text}</p>
            <Credit item={CASES[on]} className="mt-2 text-muted" />
          </div>
        </div>
      </div>
    </section>
  );
}
