"use client";

/* ==================================================================
   07 NOTHING DONE WITHOUT A WORD
   ------------------------------------------------------------------
   <Why />  id="why"

   Flip cards (after Framer "Feature Flipper"). Four tall photo cards
   in a row, each with its promise written on the photo. Tapping the
   round button (or the card) turns the card over in 3D: on the back,
   on the practice green, the promise is explained in full. Tap again
   to turn it back. Cards rise one after another as the section
   arrives. On phones they form a column of wide cards.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef, useState } from "react";
import BlockReveal from "@/components/fx/BlockReveal";
import { gsap, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Nothing done without a word";
const REASONS = [
  { title: "Everything explained", text: "What we found, what it means and what we'd do, in plain words. Patients say it in their reviews.", img: "/photos/model-chat.jpg", alt: "A patient listening as her treatment is explained", pos: "40% 35%" },
  { title: "Time for your questions", text: "Appointments leave room to ask. No question is too small, and none gets rushed.", img: "/photos/model-talk.jpg", alt: "A dentist talking with a patient under the light", pos: "55% 40%" },
  { title: "The cost before the work", text: "You hear the price of each option before you decide, with medical aid checked.", img: "/photos/screen-scan.jpg", alt: "Two dentists going over a patient's options", pos: "50% 40%" },
  { title: "Care that keeps going", text: "Regular check-ups and clear home care, so small problems stay small.", img: "/photos/model-laugh.jpg", alt: "A dentist photographing a patient's smile after treatment", pos: "50% 40%" },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Why() {
  const ref = useRef<HTMLElement | null>(null);
  const [flipped, setFlipped] = useState<number[]>([]);
  const toggle = (i: number) => setFlipped((f) => (f.includes(i) ? f.filter((x) => x !== i) : [...f, i]));

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-flip]"), { y: 80, rotateY: -25, autoAlpha: 0, duration: 1.2, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: root.querySelector("[data-cards]"), start: "top 80%", once: true } });
  });

  return (
    <section ref={ref} id="why" aria-labelledby="why-h" className="bg-surface py-section">
      <div className="wrap">
        <h2 id="why-h" className="max-w-[16ch] text-[clamp(2.4rem,4.6vw,4.4rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
          <BlockReveal>{TITLE}</BlockReveal>
        </h2>
        <ul data-cards className="mt-12 grid gap-4 [perspective:1600px] sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r, i) => {
            const back = flipped.includes(i);
            return (
              <li key={r.title} data-flip className="h-[26rem] sm:h-[30rem]">
                <button type="button" onClick={() => toggle(i)} aria-pressed={back} aria-label={`${r.title}. ${back ? "Turn back" : "Read more"}`} className="relative block size-full text-left transition-transform duration-[900ms] ease-site [transform-style:preserve-3d] motion-reduce:transition-none" style={{ transform: back ? "rotateY(180deg)" : "none" }}>
                  <span className="absolute inset-0 overflow-hidden rounded-card [backface-visibility:hidden]">
                    <Image src={r.img} alt={r.alt} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover" style={{ objectPosition: r.pos }} />
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-[rgba(18,35,42,.6)] p-6 text-white">
                      <span className="text-[clamp(1.4rem,2vw,1.7rem)] font-semibold leading-[1.1] tracking-[-0.02em]">{r.title}</span>
                      <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-[24px] leading-none text-brand">+</span>
                    </span>
                  </span>
                  <span className="absolute inset-0 flex flex-col justify-between rounded-card bg-brand p-7 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <span className="text-[clamp(1.6rem,2.4vw,2rem)] font-semibold leading-[1.1] tracking-[-0.02em]">{r.title}</span>
                    <span className="text-[19px] leading-[1.55] text-white/90">{r.text}</span>
                    <span aria-hidden className="grid size-11 place-items-center self-end rounded-full bg-white text-[24px] leading-none text-brand">×</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
