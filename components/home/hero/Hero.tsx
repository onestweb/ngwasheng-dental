"use client";

/* ==================================================================
   01 HERO
   ------------------------------------------------------------------
   Where it sits:
     import Hero from "@/components/home/hero/Hero";
     <Hero />   first on the home page

   Modelled on the client-approved "Grace Dental" reference from the
   inspos folder: a full-bleed photo of a patient being talked through
   her treatment under a deep teal wash, the promise set large at the
   bottom left (second line in soft sage), a short paragraph, a
   "Request a visit" button beside a phone pill, a floating card with
   the practice's real Google rating on the right, and a row of plain
   facts along the foot.

   Motion: the photo settles from a slow zoom and drifts as you scroll
   (GSAP ScrollTrigger); words wipe in, then the copy, card and facts
   rise in turn. Reduced motion: everything simply in place.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, revealUp, revealWords, SplitWords, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const PHOTO = { src: "/photos/hygienist-explaining.jpg", alt: "A dental assistant explaining a treatment to an older patient in the chair" };
const HEADING = { line1: "Welkom's dentist", line2: "who explains everything." };
const SUB = "General dentistry at 11 Mooi Street. What we found, your options and what they cost, explained in plain words before anything is done, with time for every question.";
const RATING = { score: "4.1", count: "18 Google reviews", quote: "Explains everything and gives a chance for questions." }; // real Google rating and review; CONFIRM before launch
const FACTS = [
  { big: "Time to ask", small: "No question rushed, none too small" },
  { big: "Plain words", small: "Every finding and cost explained first" },
  { big: "All ages", small: "Children, adults and pensioners" },
  { big: "Medical aid", small: "Most schemes accepted" }, // CONFIRM
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    const img = root.querySelector("[data-photo]");
    gsap.fromTo(img, { scale: 1.14 }, { scale: 1.04, duration: 2.6, ease: "power3.out" });
    gsap.to(img, { yPercent: 8, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } });
    const tl = gsap.timeline({ delay: 0.2 });
    tl.add(revealWords(root.querySelectorAll("[data-word]")), 0)
      .add(revealUp(root.querySelectorAll("[data-up]")), 0.45)
      .from(root.querySelector("[data-card]"), { autoAlpha: 0, y: 30, duration: 1.1, ease: "power3.out" }, 0.8)
      .from(root.querySelectorAll("[data-fact]"), { autoAlpha: 0, y: 18, duration: 0.9, stagger: 0.08, ease: "power3.out" }, 0.95);
  });

  return (
    <section ref={ref} id="hero" aria-labelledby="hero-heading" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-header-background text-white">
      {/* the photo, under a teal wash: dense on the left and at the foot where the words sit */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div data-photo className="absolute inset-[-4%] will-change-transform">
          <Image src={PHOTO.src} alt={PHOTO.alt} fill priority sizes="100vw" className="object-cover object-[62%_35%]" />
        </div>
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(18,54,58,.94)_0%,rgba(18,54,58,.78)_38%,rgba(18,54,58,.28)_70%,rgba(18,54,58,.45)_100%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-[linear-gradient(to_top,rgba(18,54,58,.97)_8%,rgba(18,54,58,0))]" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-40 bg-[linear-gradient(to_bottom,rgba(18,54,58,.7),rgba(18,54,58,0))]" />

      <div className="wrap flex flex-1 flex-col justify-end pb-8 pt-40 lg:pb-10">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div className="max-w-3xl">
            <p data-up className="mb-5 inline-flex items-center gap-2 rounded-control bg-white/10 px-3.5 py-2 text-[14px] font-medium text-white/90">
              <span className="size-2 rounded-full bg-[#9fcab4]" aria-hidden="true" />
              {SITE.addressLine}
            </p>
            <h1 id="hero-heading" className="text-[clamp(2.7rem,5.9vw,5.6rem)] leading-[0.98]">
              <SplitWords>{HEADING.line1}</SplitWords>
              <br />
              <span className="text-[#b9dccb]">
                <SplitWords>{HEADING.line2}</SplitWords>
              </span>
            </h1>
            <p data-up className="mt-6 max-w-xl text-[clamp(17px,1.35vw,19px)] text-white/85">
              {SUB}
            </p>
            <div data-up className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="/contact#book" variant="light" size="lg">
                Request a visit
              </Button>
              <a href={`tel:${SITE.phone.tel}`} className="inline-flex min-h-14 items-center gap-3 rounded-control bg-white/10 px-5 text-[17px] font-semibold ring-1 ring-inset ring-white/25 transition-colors hover:bg-white/20">
                <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                </svg>
                {SITE.phone.display}
              </a>
            </div>
          </div>

          {/* proof card: the practice's real rating and review */}
          <figure data-card className="w-full max-w-sm rounded-card bg-[rgba(18,54,58,.72)] p-6 ring-1 ring-inset ring-white/15 backdrop-blur-md lg:mb-2 lg:w-[21rem]">
            <div className="flex items-baseline gap-3">
              <span className="f-head text-[44px] font-semibold leading-none">{RATING.score}</span>
              <span className="flex gap-0.5 text-[#b9dccb]" aria-label="4 out of 5 stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <svg key={i} viewBox="0 0 20 20" className={`size-4 ${i === 4 ? "opacity-35" : ""}`} fill="currentColor" aria-hidden="true">
                    <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z" />
                  </svg>
                ))}
              </span>
            </div>
            <blockquote className="mt-4 text-[17px] leading-snug">&ldquo;{RATING.quote}&rdquo;</blockquote>
            <figcaption className="mt-3 text-[14px] text-white/65">A patient, from {RATING.count}</figcaption>
          </figure>
        </div>

        {/* plain facts along the foot */}
        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/15 pt-6 lg:grid-cols-4">
          {FACTS.map((f) => (
            <li data-fact key={f.big}>
              <p className="f-head text-[clamp(1.3rem,1.8vw,1.6rem)] font-semibold leading-tight">{f.big}</p>
              <p className="mt-1 text-[14px] text-white/70">{f.small}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
