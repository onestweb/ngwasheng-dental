"use client";

/* ==================================================================
   01 HERO
   ------------------------------------------------------------------
   Where it sits:
     import Hero from "@/components/home/hero/Hero";
     <Hero />   first on the home page

   A deep teal stage split in two. Left: the promise patients already
   make about this practice in their reviews ("explains everything"),
   the address, and the phone number set large, because Google doesn't
   even list it. Right: the Three.js tooth-N, turning while labels
   explain its crown, enamel and root one at a time. Under it all, a
   strip with the practice's real Google rating.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import dynamic from "next/dynamic";
import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, revealUp, revealWords, SplitWords, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

const ToothScene = dynamic(() => import("./ToothScene"), { ssr: false });

/* ==================================================================
   1. CONTENT
   ================================================================== */
const HEADING = { before: "Welkom's dentist who", mark: "explains", after: "everything." };
const SUB = "General dentistry at 11 Mooi Street, where every finding, option and cost is explained in plain words before anything is done.";
const RATING = { score: "4.1", count: "18 Google reviews", quote: "Explains everything and gives a chance for questions." }; // real Google rating and review; CONFIRM before launch that it still stands

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    const tl = gsap.timeline({ delay: 0.15 });
    tl.add(revealWords(root.querySelectorAll("[data-word]")), 0).add(revealUp(root.querySelectorAll("[data-up]")), 0.5);
  });

  return (
    <section ref={ref} id="hero" aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-header-background text-white">
      <div className="wrap grid min-h-[100svh] items-center gap-6 pb-10 pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pt-36">
        <div className="order-2 lg:order-1">
          <h1 id="hero-heading" className="text-[clamp(2.7rem,6.2vw,5.8rem)] leading-[0.98]">
            <SplitWords>{HEADING.before}</SplitWords> <span className="text-[#9fcab4]"><SplitWords>{HEADING.mark}</SplitWords></span>{" "}
            <SplitWords>{HEADING.after}</SplitWords>
          </h1>
          <p data-up className="mt-6 max-w-lg text-[clamp(17px,1.4vw,19px)] text-white/85">
            {SUB}
          </p>
          <div data-up className="mt-9">
            <p className="text-[15px] text-white/65">Call the practice</p>
            <a href={`tel:${SITE.phone.tel}`} className="f-head mt-1 inline-block text-[clamp(2.2rem,4.4vw,3.6rem)] font-semibold leading-none tracking-[-0.02em] hover:text-[#9fcab4]">
              {SITE.phone.display}
            </a>
          </div>
          <div data-up className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact#book" variant="sage" size="lg">
              Request a visit
            </Button>
            <Button href="/treatments" variant="light" size="lg">
              Treatments explained
            </Button>
          </div>
        </div>

        <div className="relative order-1 h-[52svh] min-h-[24rem] lg:order-2 lg:h-[78svh]">
          <ToothScene className="absolute inset-0" />
        </div>
      </div>

      <div className="bg-white/6">
        <div className="wrap flex flex-col gap-2 py-5 text-[15px] sm:flex-row sm:items-center sm:gap-8">
          <p data-up>
            <span className="f-head text-[22px] font-semibold">{RATING.score}</span> <span className="text-white/75">from {RATING.count}</span>
          </p>
          <p data-up className="text-white/85">&ldquo;{RATING.quote}&rdquo;</p>
          <p data-up className="text-white/60 sm:ml-auto">{SITE.addressLine}</p>
        </div>
      </div>
    </section>
  );
}
