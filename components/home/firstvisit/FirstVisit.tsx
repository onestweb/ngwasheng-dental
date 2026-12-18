"use client";

/* ==================================================================
   06 YOUR FIRST VISIT
   ------------------------------------------------------------------
   <FirstVisit />  id="first-visit"

   A sideways strip of four tall photo cards, one per step of a first
   visit, each with its title and a short paragraph under the photo.
   On wide screens the strip moves sideways as you scroll down (GSAP
   ScrollTrigger, pinned); on phones and under reduced motion it is a
   swipeable row. Ends with a link to the contact page.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import SectionHeading from "@/components/ui/sectionheading/SectionHeading";
import { VISIT_STEPS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Your first visit, step by step";
const TEXT = "So you know exactly what will happen before you arrive.";
const PHOTOS = [
  { src: "/photos/dentist-patient-light-sm.jpg", alt: "A patient arriving for her appointment", pos: "60% 40%" },
  { src: "/photos/hygienist-explaining-sm.jpg", alt: "A patient talking with the dental team", pos: "40% 40%" },
  { src: "/photos/braces-closeup-sm.jpg", alt: "A close look at a patient's teeth", pos: "50% 40%" },
  { src: "/photos/two-dentists-scan-sm.jpg", alt: "Dentists explaining what they found", pos: "50% 40%" },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function FirstVisit() {
  const pin = useRef<HTMLDivElement | null>(null);
  useGsap(pin, (root) => {
    const track = root.querySelector<HTMLElement>("[data-track]");
    if (!track || !matchMedia("(min-width: 1024px)").matches) return;
    const dist = () => track.scrollWidth - root.clientWidth + 48;
    gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: root, start: "top 12%", end: () => `+=${dist()}`, scrub: 0.6, pin: true, invalidateOnRefresh: true } });
  });

  return (
    <Reveal id="first-visit" labelledBy="visit-h" className="overflow-hidden py-[clamp(5rem,12vw,10rem)]">
      <div className="wrap">
        <SectionHeading id="visit-h" title={TITLE} mark="step by step" text={TEXT} align="split" />
      </div>
      <div ref={pin} className="mt-14">
        <ol data-track className="wrap grid gap-10 sm:grid-cols-2 lg:flex lg:w-max lg:max-w-none lg:gap-5">
          {VISIT_STEPS.map((s, i) => (
            <li key={s.title} className="lg:w-[30rem] lg:shrink-0">
              <Photo {...PHOTOS[i]} position={PHOTOS[i].pos} className="aspect-[4/5]" reveal={false} sizes="(min-width:1024px) 30rem, (min-width:640px) 50vw, 100vw" />
              <h3 className="mt-6 text-[clamp(1.6rem,2.4vw,2.1rem)]">{s.title}</h3>
              <p className="mt-3 max-w-md text-[17px]">{s.text}</p>
            </li>
          ))}
          <li className="flex flex-col justify-center rounded-card bg-brand p-8 text-white lg:w-[24rem] lg:shrink-0">
            <p className="f-head text-[32px] font-semibold leading-tight">Ready when you are.</p>
            <p className="mt-3 text-white/85">Call, WhatsApp or send a request, and we&rsquo;ll find you a time.</p>
            <div className="mt-8">
              <Button href="/contact" variant="light">
                Contact the practice
              </Button>
            </div>
          </li>
        </ol>
      </div>
    </Reveal>
  );
}
