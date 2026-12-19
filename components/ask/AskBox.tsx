"use client";

/* ==================================================================
   ASK ANYTHING (ask page)
   ------------------------------------------------------------------
   <AskBox />  id="ask-box"

   A single large question box. As the visitor types, the answers the
   practice has already written (about booking, treatment, costs and
   the visit) filter in below it, best match first. Whatever they've
   typed can go straight to Dr Ngwasheng on WhatsApp with one button,
   so a question never ends in "no results". Empty, it shows the
   questions people ask most.
   ================================================================== */

import ToothPet from "@/components/fx/ToothPet";
import { useMemo, useState } from "react";
import Button from "@/components/buttons/Button";
import { whatsappHref } from "@/components/ui/site";
import { CONTACT_FAQ, HOME_FAQ, TREATMENT_FAQ } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const ALL = [...HOME_FAQ, ...TREATMENT_FAQ, ...CONTACT_FAQ].filter((x, i, a) => a.findIndex((y) => y.q === x.q) === i);
const STOP = new Set("a an the i is it to do does can of for in on my me you your we our and or how what when where will be are with".split(" "));
const SUGGEST = ["Does it hurt?", "How much does it cost?", "Do you take medical aid?", "Can I come on Saturday?"];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function AskBox() {
  const [q, setQ] = useState("");
  const words = q.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w));
  const hits = useMemo(() => {
    if (!words.length) return ALL.slice(0, 4);
    return ALL.map((x) => {
      const hay = `${x.q} ${x.a}`.toLowerCase();
      return { ...x, score: words.reduce((s, w) => s + (hay.includes(w) ? (x.q.toLowerCase().includes(w) ? 2 : 1) : 0), 0) };
    })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
  }, [words.join(" ")]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section id="ask-box" aria-labelledby="ask-h" className="py-section">
      <div className="wrap max-w-4xl">
        <div className="flex items-end justify-between gap-6">
          <h2 id="ask-h" className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            What would you like to know?
          </h2>
          <ToothPet listening={q.trim().length > 0} className="w-[clamp(4.5rem,9vw,7rem)] shrink-0 cursor-pointer" />
        </div>
        <label className="mt-10 block">
          <span className="sr-only">Type your question</span>
          <textarea value={q} onChange={(e) => setQ(e.target.value)} rows={2} placeholder="Type your question, in your own words…" className="w-full resize-none rounded-[24px] bg-surface px-6 py-5 text-[clamp(1.25rem,2.2vw,1.7rem)] font-medium leading-[1.4] outline-none ring-2 ring-transparent transition focus:ring-brand" />
        </label>
        {!q && (
          <div className="mt-4 flex flex-wrap gap-2">
            {SUGGEST.map((s) => (
              <button key={s} type="button" onClick={() => setQ(s)} className="min-h-11 rounded-control bg-brand-light px-4 text-[15px] font-medium text-brand hover:bg-accent-light">
                {s}
              </button>
            ))}
          </div>
        )}

        <div className="mt-10" aria-live="polite">
          <p className="text-[16px] font-semibold text-muted">{q ? (hits.length ? "Answers we've already written" : "We haven't written that one down yet") : "Asked most often"}</p>
          <ul className="mt-4 grid gap-3">
            {hits.map((h) => (
              <li key={h.q} className="rounded-[22px] bg-surface p-6 [animation:ask-in_.35s_var(--motion-ease)] sm:p-7">
                <p className="text-[clamp(1.2rem,1.8vw,1.45rem)] font-semibold">{h.q}</p>
                <p className="mt-2 text-[17px]">{h.a}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-4 rounded-[28px] bg-header-background p-7 text-white sm:grid-cols-[1fr_auto] sm:items-center sm:p-9">
            <p className="text-[18px]">{q.trim() ? <>Send &ldquo;{q.trim().slice(0, 80)}{q.trim().length > 80 ? "…" : ""}&rdquo; to Dr Ngwasheng and get a real answer.</> : "Or just ask the dentist directly."}</p>
            <Button href={whatsappHref(q.trim() ? `Hi Dr Ngwasheng, I have a question: ${q.trim()}` : undefined)} external variant="sage">
              Ask on WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
