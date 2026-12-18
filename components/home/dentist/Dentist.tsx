"use client";

/* ==================================================================
   05 MEET THE DENTIST
   ------------------------------------------------------------------
   <Dentist />  id="dentist"

   A magazine masthead, not a card: the dentist's name runs right
   across the page in very large type, and the treatment room photo
   sits in the shape of the practice's tooth, overlapping the name.
   As you scroll the name slides a little sideways and the photo drifts
   inside its tooth (parallax). The biography sits beside it in plain
   text, with the areas of practice written as one sentence.
   Client references: Lazman Studio "Team: The Masthead", kopp
   "Media showcase / Parallax".

   TO CONFIRM: full name, qualifications, years in practice, areas of
   practice and a real portrait. The photo shows the room, not a
   person, so no stranger is ever presented as the dentist.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import { NTOOTH } from "@/components/ui/brand/Logo";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const ROOM = { src: "/photos/surgery-room-team.jpg", alt: "The treatment room with its chair, light and instruments", pos: "40% 50%" };
const BIO = [
  "Dr Ngwasheng runs a general practice at 11 Mooi Street, looking after patients of every age in Welkom Central.", // CONFIRM
  "Patients come back for the same reason they mention in their reviews: every step is explained, and there is always time for questions.",
];
const FOCUS = "General dentistry, extractions and fillings, dentures, and children's check-ups."; // CONFIRM

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Dentist() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const st = { trigger: root, start: "top bottom", end: "bottom top", scrub: true };
    gsap.fromTo(root.querySelector("[data-name]"), { xPercent: 6 }, { xPercent: -8, ease: "none", scrollTrigger: st });
    gsap.fromTo(root.querySelector("[data-room]"), { yPercent: -10, scale: 1.15 }, { yPercent: 10, scale: 1.15, ease: "none", scrollTrigger: st });
    gsap.from(root.querySelector("[data-tooth]"), { scale: 0.6, rotate: -8, autoAlpha: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: root, start: "top 70%", once: true } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 28, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 55%", once: true } });
  });

  return (
    <section ref={ref} id="dentist" aria-labelledby="dentist-h" className="overflow-hidden bg-surface py-[clamp(5rem,11vw,9rem)]">
      <h2 id="dentist-h" data-name className="pl-[var(--gutter)] text-[clamp(3.4rem,13.5vw,15rem)] lg:whitespace-nowrap leading-[0.85] tracking-[-0.05em] text-brand">
        {SITE.dentist.name}
      </h2>

      <div className="wrap relative -mt-[clamp(1.5rem,5vw,5rem)] grid items-end gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* The room, inside the practice's tooth */}
        <div data-tooth className="relative mx-auto aspect-[68/98] w-[min(100%,24rem)] lg:mx-0 lg:w-full lg:max-w-[28rem]">
          <svg width="0" height="0" className="absolute" aria-hidden="true">
            <clipPath id="dentist-tooth" clipPathUnits="objectBoundingBox">
              <path d={NTOOTH} transform="scale(0.0147059 0.0102041) translate(-26 -9)" />
            </clipPath>
          </svg>
          <div className="absolute inset-0 overflow-hidden" style={{ clipPath: "url(#dentist-tooth)" }}>
            <div data-room className="absolute inset-0">
              <Image src={ROOM.src} alt={ROOM.alt} fill sizes="(min-width:1024px) 28rem, 24rem" className="object-cover" style={{ objectPosition: ROOM.pos }} />
            </div>
          </div>
        </div>

        <div className="pb-2">
          <p data-up className="text-[18px] font-semibold text-brand">
            {SITE.dentist.title}
          </p>
          {BIO.map((b) => (
            <p data-up key={b.slice(0, 16)} className="mt-5 max-w-xl text-[clamp(1.15rem,1.5vw,1.35rem)] leading-[1.55]">
              {b}
            </p>
          ))}
          <p data-up className="mt-8 max-w-xl text-[18px] leading-[1.55] text-muted">
            <span className="font-semibold text-foreground">Areas of practice: </span>
            {FOCUS}
          </p>
        </div>
      </div>
    </section>
  );
}
