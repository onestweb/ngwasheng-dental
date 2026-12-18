"use client";

/* ==================================================================
   02 THE PRACTICE
   ------------------------------------------------------------------
   <Practice />  after the hero, id="practice" (nav: About the practice)

   No boxes: one sentence set across the whole page, with small photos
   sitting inside the line like words. As you scroll, the sentence fills
   in word by word from pale to ink (scrubbed to the scroll), and each
   photo opens out of a slit as the words reach it. Under it, two short
   paragraphs in plain text and a link to the treatments.
   Client references: kopp "section transitions / scroll animations",
   Lazman Studio "The Manifesto".

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { Fragment, useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ------------------------------------------------------------------
   The sentence is split into parts; a part with `img` is a photo that
   sits in the line between the words around it.
   ================================================================== */
type Part = { text: string } | { img: string; alt: string; pos?: string };
const SENTENCE: Part[] = [
  { text: "We talk you through" },
  { img: "/photos/hygienist-explaining-sm.jpg", alt: "A dental assistant explaining treatment to a patient", pos: "40% 40%" },
  { text: "every tooth," },
  { img: "/photos/two-dentists-scan-sm.jpg", alt: "Two dentists looking closely at a patient's teeth", pos: "50% 40%" },
  { text: "every option and every cost," },
  { img: "/photos/patient-chair-view-sm.jpg", alt: "A patient in the dental chair", pos: "60% 50%" },
  { text: "before anything is done." },
];
const COLUMNS = [
  "Every visit starts with a conversation and ends with a plan you understand. The dentist shows you what was found, explains each option and its cost, and answers every question before treatment starts.",
  "Families, pensioners, students and people working in town come to 11 Mooi Street in Welkom Central for check-ups, fillings, extractions, root canals, dentures and care for children.",
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Practice() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.querySelector("[data-line]"), start: "top 80%", end: "bottom 45%", scrub: 0.5 } });
    // Each word and photo takes its turn in reading order.
    root.querySelectorAll("[data-fill],[data-pic]").forEach((el, i) => {
      if (el.hasAttribute("data-pic"))
        tl.fromTo(el, { clipPath: "inset(48% 0% 48% 0% round 999px)" }, { clipPath: "inset(0% 0% 0% 0% round 999px)", duration: 1.2, ease: "power2.out" }, i * 0.5);
      else tl.fromTo(el, { opacity: 0.16 }, { opacity: 1, duration: 0.6, ease: "none" }, i * 0.5);
    });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 28, stagger: 0.12, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root.querySelector("[data-cols]"), start: "top 85%", once: true } });
  });

  return (
    <section ref={ref} id="practice" aria-labelledby="practice-h" className="py-[clamp(6rem,14vw,12rem)]">
      <div className="wrap">
        <h2 id="practice-h" data-line className="text-[clamp(2.1rem,5.4vw,5rem)] font-semibold leading-[1.12] tracking-[-0.03em] [text-wrap:pretty]">
          <span className="sr-only">We talk you through every tooth, every option and every cost, before anything is done.</span>
          <span aria-hidden="true">
            {SENTENCE.map((p, i) =>
              "text" in p ? (
                <Fragment key={i}>
                  {p.text.split(" ").map((w, j) => (
                    <Fragment key={j}>
                      <span data-fill className={/every|cost|done/.test(w) && i > 0 ? "text-brand" : ""}>
                        {w}
                      </span>{" "}
                    </Fragment>
                  ))}
                </Fragment>
              ) : (
                <Fragment key={i}>
                  <span data-pic className="relative mx-[0.06em] inline-block h-[0.82em] w-[1.9em] translate-y-[0.08em] overflow-hidden rounded-full align-baseline">
                    <Image src={p.img} alt="" fill sizes="160px" className="object-cover" style={{ objectPosition: p.pos }} />
                  </span>{" "}
                </Fragment>
              ),
            )}
          </span>
        </h2>

        <div data-cols className="mt-[clamp(3.5rem,7vw,6rem)] grid gap-8 md:grid-cols-2 lg:ml-[33%] lg:gap-14">
          {COLUMNS.map((c) => (
            <p data-up key={c.slice(0, 12)} className="text-[18px] leading-[1.6]">
              {c}
            </p>
          ))}
          <div data-up>
            <Button href="/treatments">See every treatment explained</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
