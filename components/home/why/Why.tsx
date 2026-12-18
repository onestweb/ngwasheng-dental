"use client";

/* ==================================================================
   03 WHY CHOOSE US
   ------------------------------------------------------------------
   <Why />  id="why"

   A spotlight, not a row of cards. On wide screens the section pins
   for a while: the four reasons sit as large lines on the right and
   only the one you have scrolled to is in full colour, with its short
   explanation opening under it; the others stay pale. On the left a
   tall photo changes with each reason, wiping up from below.
   On phones and under reduced motion it is a plain list, each reason
   with its photo, nothing pinned.
   Client references: kopp "How it works: Spotlight" and
   "Testimonials: Masked panels".

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Nothing done without a word";
const REASONS = [
  { title: "Everything explained", text: "What we found, what it means and what we'd do, in plain words. Patients say it in their reviews.", img: "/photos/hygienist-explaining.jpg", alt: "A patient listening as her treatment is explained", pos: "40% 35%" },
  { title: "Time for your questions", text: "Appointments leave room to ask. No question is too small, and none gets rushed.", img: "/photos/dentist-patient-light.jpg", alt: "A dentist talking with a patient under the light", pos: "55% 40%" },
  { title: "The cost before the work", text: "You hear the price of each option before you decide, with medical aid checked.", img: "/photos/two-dentists-scan.jpg", alt: "Two dentists going over a patient's options", pos: "50% 40%" },
  { title: "Care that keeps going", text: "Regular check-ups and clear home care, so small problems stay small.", img: "/photos/smile-photo.jpg", alt: "A dentist photographing a patient's smile after treatment", pos: "50% 40%" },
];
const DESKTOP = "(min-width: 1024px) and (min-height: 680px)";

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Why() {
  const ref = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);

  useGsap(ref, (root) => {
    const mm = gsap.matchMedia();
    mm.add(DESKTOP, () => {
      setPinned(true);
      const st = ScrollTrigger.create({
        trigger: root.querySelector("[data-stage]"),
        start: "top top",
        end: () => `+=${innerHeight * (REASONS.length - 0.4)}`,
        pin: true,
        scrub: true,
        onUpdate: (s) => setActive(Math.min(REASONS.length - 1, Math.floor(s.progress * REASONS.length))),
      });
      return () => {
        st.kill();
        setPinned(false);
        setActive(0);
      };
    });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 30, stagger: 0.08, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 75%", once: true } });
    return () => mm.revert();
  });

  return (
    <section ref={ref} id="why" aria-labelledby="why-h" className="bg-surface">
      <div data-stage className="wrap grid gap-10 py-[clamp(5rem,10vw,8rem)] lg:h-svh lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20 lg:py-0">
        {/* Photos, stacked; the active one wipes up over the others */}
        <div className="relative hidden aspect-[4/5] max-h-[78svh] w-full overflow-hidden rounded-[28px] lg:block">
          {REASONS.map((r, i) => (
            <div
              key={r.img}
              className="absolute inset-0 transition-[clip-path,transform] duration-[1100ms] ease-[cubic-bezier(.7,0,.2,1)]"
              style={{ clipPath: i <= active ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)", transform: i === active ? "scale(1)" : "scale(1.08)", zIndex: i }}
            >
              <Image src={r.img} alt={i === active ? r.alt : ""} fill sizes="45vw" className="object-cover" style={{ objectPosition: r.pos }} />
            </div>
          ))}
          <p className="absolute bottom-5 left-5 z-10 rounded-full bg-white/90 px-4 py-2 text-[14px] font-semibold text-brand tnum">
            {active + 1} of {REASONS.length}
          </p>
        </div>

        <div>
          <h2 id="why-h" data-up className="text-[clamp(1.3rem,1.8vw,1.6rem)] font-semibold text-brand">
            {TITLE}
          </h2>
          <ul className="mt-6 grid gap-[clamp(1.4rem,3vh,2.4rem)] lg:mt-10">
            {REASONS.map((r, i) => {
              const on = !pinned || i === active;
              return (
                <li data-up key={r.title}>
                  <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-[22px] lg:hidden">
                    <Image src={r.img} alt={r.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: r.pos }} />
                  </div>
                  <h3 className={`text-[clamp(2rem,4.4vw,4.1rem)] leading-[1] tracking-[-0.035em] transition-[opacity,transform,color] duration-700 ease-site ${on ? "opacity-100" : "opacity-[0.18]"} ${pinned && i === active ? "translate-x-3 text-brand" : ""}`}>
                    {r.title}
                  </h3>
                  <div className={`grid transition-[grid-template-rows,opacity] duration-700 ease-site ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <p className="overflow-hidden pt-3 text-[18px] leading-[1.55] lg:max-w-md lg:translate-x-3">{r.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
