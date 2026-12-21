"use client";

/* ==================================================================
   PATIENT REVIEWS
   ------------------------------------------------------------------
   <Reviews />  id="reviews"

   A conversation. Reviews arrive as large speech shapes from the left
   and the right in turn, and settle as you scroll. Entries are samples
   (lib/samples.ts).
   ================================================================== */

import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { REVIEWS } from "@/lib/samples";

const SIDE = ["bg-surface text-foreground mr-auto rounded-bl-none", "bg-brand text-white ml-auto rounded-br-none", "bg-accent-light text-foreground mr-auto rounded-bl-none"];

export default function Reviews() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-say]").forEach((s, i) => {
      gsap.fromTo(s, { xPercent: i % 2 ? 24 : -24, scale: 0.8, autoAlpha: 0, transformOrigin: i % 2 ? "100% 100%" : "0% 100%" }, { xPercent: 0, scale: 1, autoAlpha: 1, ease: "power2.out", scrollTrigger: { trigger: s.parentElement, start: "top 95%", end: "top 50%", scrub: 0.5 } });
    });
  });

  return (
    <section ref={ref} id="reviews" aria-labelledby="reviews-h" className="overflow-hidden py-section">
      <div className="wrap">
        <h2 id="reviews-h" className="text-[clamp(2.6rem,6.4vw,6rem)] leading-[0.95] tracking-[-0.045em] text-brand">
          They asked, too
        </h2>
        <ul className="mt-14 grid gap-6">
          {REVIEWS.map((r, i) => (
            <li key={r.name}>
              <div data-say className={`w-full rounded-[2.5rem] p-7 sm:p-11 lg:w-[72%] ${SIDE[i]}`}>
                <blockquote className="text-balance text-[clamp(1.5rem,2.9vw,2.6rem)] font-medium leading-[1.2] tracking-[-0.025em]">{r.text}</blockquote>
                <p className="mt-7 text-[17px] font-semibold">{r.name}</p>
                <p className="text-[15px] opacity-85">{r.about}. Sample review</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
