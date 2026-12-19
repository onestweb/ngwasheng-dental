"use client";

/* ==================================================================
   TREATMENTS, EXPLAINED (explained page)
   ------------------------------------------------------------------
   <Explainer />  id="explainer"; each treatment keeps its id, so a link
   like /explained#fillings opens that treatment.

   Patients say the practice "explains everything and gives a chance
   for questions", so the Treatments, explained page is built the way an
   explanation goes in the chair. Pick a treatment from the list on the
   left (a scrolling strip of chips on phones); on the right, the four
   questions everyone asks about it sit as tabs: What is it? Will I
   feel it? How long? And afterwards? The answer is set large, word by
   word, and a "Still not sure?" button sends that exact question to
   WhatsApp.

   TO CONFIRM: the "feel" and "afterwards" answers are typical for
   general dentistry; check them with Dr Ngwasheng.
   ================================================================== */

import { useEffect, useState } from "react";
import Button from "@/components/buttons/Button";
import { whatsappHref } from "@/components/ui/site";
import { TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const FEEL: Record<string, string> = {
  "check-up": "Nothing sore. A mirror, a light and a gentle probe; X-rays only if we need a closer look.",
  assessment: "Nothing sore. It's a longer look and a longer talk.",
  cleaning: "Some scraping and vibration, and a little sensitivity on the gums for some people.",
  gums: "Tender gums can sting a little while they're cleaned. We can numb the area if needed.",
  fillings: "The area is numbed first, so you feel pressure and hear the drill, but no pain.",
  crowns: "Numbed like a filling. The try-in and fitting visits are easy.",
  whitening: "Some people feel sensitive teeth for a day or two. The gel is checked by us.",
  extractions: "Pressure and pushing, not pain: the area is properly numb before we start.",
  "root-canal": "With good numbing it feels much like a long filling. The pain usually goes once the nerve is treated.",
  dentures: "Impressions feel like soft putty in the mouth for a minute or two.",
  children: "Nothing sore on a first visit: counting teeth, a ride in the chair and a look in the mirror.",
};
const AFTER: Record<string, string> = {
  "check-up": "You leave with a plan in plain words and its cost, and your next check-up booked.",
  assessment: "A written plan: what's needed now, what can wait, and what each step costs.",
  cleaning: "Smooth, clean teeth. Brush gently that evening if the gums are tender.",
  gums: "Less bleeding within a week or two, if you keep up the brushing and flossing we show you.",
  fillings: "Wait for the numbness to wear off before you eat. You can use the tooth the same day.",
  crowns: "A temporary crown between visits; avoid sticky food on it until the real one is fitted.",
  whitening: "Avoid coffee, tea and red wine for a day or two after each session.",
  extractions: "Bite on gauze, rest, no rinsing for a day. We explain the aftercare and give it to you in writing.",
  "root-canal": "The tooth may feel bruised for a few days. A filling or crown protects it afterwards.",
  dentures: "A few adjustment visits are normal until they feel right.",
  children: "A calm first visit, and the next one booked for six months' time.",
};
const TABS = [
  { id: "what", q: "What is it?" },
  { id: "feel", q: "Will I feel it?" },
  { id: "long", q: "How long?" },
  { id: "after", q: "And afterwards?" },
] as const;

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Explainer() {
  const [t, setT] = useState(TREATMENTS[0].id);
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("what");
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!TREATMENTS.some((x) => x.id === id)) return;
    const f = requestAnimationFrame(() => setT(id));
    return () => cancelAnimationFrame(f);
  }, []);
  const tr = TREATMENTS.find((x) => x.id === t)!;
  const answer = tab === "what" ? tr.long : tab === "feel" ? FEEL[t] : tab === "long" ? `About ${tr.time.toLowerCase()}.` : AFTER[t];
  const asked = TABS.find((x) => x.id === tab)!.q;

  return (
    <section id="explainer" aria-labelledby="exp-h" className="py-section">
      <div className="wrap">
        <h2 id="exp-h" className="max-w-2xl text-[clamp(2.2rem,4.4vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          Pick a treatment, ask a question
        </h2>
        <div className="mt-12 grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
          <ul className="-mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-2 lg:mx-0 lg:grid lg:overflow-visible lg:px-0" aria-label="Treatments">
            {TREATMENTS.map((x) => (
              <li key={x.id} id={x.id} className="shrink-0 scroll-mt-28">
                <button type="button" aria-pressed={x.id === t} onClick={() => setT(x.id)} className={`min-h-12 w-full rounded-[14px] px-4 text-left text-[16px] font-medium transition-colors lg:min-h-13 lg:px-5 lg:text-[17px] ${x.id === t ? "bg-brand text-white" : "bg-surface hover:bg-surface-hover"}`}>
                  {x.name}
                </button>
              </li>
            ))}
          </ul>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div role="tablist" aria-label={`Questions about ${tr.name}`} className="flex flex-wrap gap-2">
              {TABS.map((x) => (
                <button key={x.id} type="button" role="tab" aria-selected={tab === x.id} onClick={() => setTab(x.id)} className={`min-h-11 rounded-control px-4 text-[15px] font-semibold transition-colors ${tab === x.id ? "bg-accent text-header-background" : "bg-surface hover:bg-surface-hover"}`}>
                  {x.q}
                </button>
              ))}
            </div>
            <div role="tabpanel" className="mt-5 grid min-h-[22rem] content-between gap-10 rounded-[28px] bg-header-background p-8 text-white sm:p-12" aria-live="polite">
              <div key={`${t}-${tab}`}>
                <p className="text-[16px] font-semibold text-[var(--on-dark)]">
                  {tr.name}: {asked.toLowerCase()}
                </p>
                <p className="mt-4 text-[clamp(1.5rem,2.6vw,2.2rem)] font-medium leading-[1.3] tracking-[-0.01em]">
                  {answer.split(" ").map((w, i) => (
                    <span key={i} className="inline-block pr-[0.28em] [animation:ask-in_.5s_var(--motion-ease)_both]" style={{ animationDelay: `${Math.min(i, 30) * 22}ms` }}>
                      {w}
                    </span>
                  ))}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Button href={whatsappHref(`Hi Dr Ngwasheng, a question about ${tr.name.toLowerCase()}: `)} external variant="sage">
                  Still not sure? Ask
                </Button>
                <Button href="/mooi-street#book" variant="light">
                  Book this
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
