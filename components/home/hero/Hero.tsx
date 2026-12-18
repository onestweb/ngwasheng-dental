"use client";

/* ==================================================================
   01 HERO
   ------------------------------------------------------------------
   Where it sits:
     import Hero from "@/components/home/hero/Hero";
     <Hero />   first on the home page

   Two references from supahero.io, mixed:
     - Spectrum.Life: the name set as a giant wordmark across the full
       width (here the tooth stands in for the N, as in the logo).
     - Superpower: a centred headline with tilted photo cards floating
       around it, each with a small caption under it.

   The cards are the practice's promise in miniature: each one
   "explains" a treatment (name and time) under its photo. They sit in
   3D at different depths, drift with the pointer (deeper cards move
   less) and spread apart as you scroll. On phones they line up as a
   swipeable row under the buttons.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { Mark } from "@/components/ui/brand/Logo";
import { gsap, revealUp, revealWords, SplitWords, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ------------------------------------------------------------------
   Card positions are percentages of the hero (desktop). depth sets
   how strongly a card follows the pointer and the scroll.
   ================================================================== */
const HEADING = "Every step explained, in plain words.";
const SUB = "General dentistry at 11 Mooi Street, Welkom Central. You see what we see, hear every option and its cost, and ask anything before we start.";
const CARDS = [
  { src: "/photos/face-shield-exam-sm.jpg", alt: "A dentist examining a patient", label: "Check-ups", note: "30 minutes", x: 4, y: 8, w: 13, r: -9, depth: 1.2, pos: "50% 30%" },
  { src: "/photos/braces-closeup-sm.jpg", alt: "A close look at a patient's teeth", label: "See what we see", note: "Shown on the X-ray", x: 16, y: 52, w: 10, r: 7, depth: 0.6, pos: "50% 40%" },
  { src: "/photos/hygienist-explaining-sm.jpg", alt: "A patient listening as her treatment is explained", label: "Plain words", note: "Options and costs first", x: 2, y: 66, w: 12, r: -4, depth: 1.5, pos: "40% 40%" },
  { src: "/photos/dentist-loupes-sm.jpg", alt: "A dentist working with magnifying loupes", label: "Fillings", note: "30 to 60 minutes", x: 82, y: 6, w: 13, r: 8, depth: 1.3, pos: "45% 40%" },
  { src: "/photos/smile-photo-sm.jpg", alt: "A dentist photographing a smiling patient", label: "Children's care", note: "Calm first visits", x: 74, y: 46, w: 10, r: -8, depth: 0.7, pos: "50% 35%" },
  { src: "/photos/microscope-treatment-sm.jpg", alt: "Treatment under a dental microscope", label: "Root canals", note: "Saves the tooth", x: 85, y: 64, w: 12, r: 5, depth: 1.6, pos: "50% 30%" },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root);
    const word = root.querySelector("[data-wordmark]");

    // entrance: the wordmark rises in two blocks, then the copy, then the cards land
    const tl = gsap.timeline({ delay: 0.1 });
    tl.from(root.querySelectorAll("[data-wm-part]"), { yPercent: 110, duration: 1.3, stagger: 0.08, ease: "power4.out" }, 0)
      .add(revealWords(root.querySelectorAll("[data-word]")), 0.35)
      .add(revealUp(root.querySelectorAll("[data-up]")), 0.7)
      .from(cards, { autoAlpha: 0, y: 80, scale: 0.85, duration: 1.4, stagger: 0.07, ease: "power3.out" }, 0.55);

    // pointer: cards drift at their own depth
    const movers = cards.map((c) => ({
      d: Number(c.dataset.depth),
      x: gsap.quickTo(c, "x", { duration: 1.1, ease: "power3.out" }),
      y: gsap.quickTo(c, "y", { duration: 1.1, ease: "power3.out" }),
      ry: gsap.quickTo(c, "rotationY", { duration: 1.1, ease: "power3.out" }),
    }));
    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      movers.forEach((m) => {
        m.x(nx * 36 * m.d);
        m.y(ny * 28 * m.d);
        m.ry(nx * 14 * m.d);
      });
    };
    if (matchMedia("(pointer: fine)").matches) window.addEventListener("pointermove", onMove, { passive: true });

    // scroll: the cards spread out and the wordmark eases up
    cards.forEach((c) => {
      const side = Number(c.dataset.x) < 50 ? -1 : 1;
      gsap.to(c.firstElementChild, { xPercent: side * 60 * Number(c.dataset.depth), yPercent: -40 * Number(c.dataset.depth), ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.6 } });
    });
    gsap.to(word, { yPercent: -18, opacity: 0.35, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } });

    return () => window.removeEventListener("pointermove", onMove);
  });

  return (
    <section ref={ref} id="hero" aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-surface pt-[8.5rem] text-foreground">
      {/* the giant wordmark, tooth for the N */}
      <div data-wordmark className="wrap" aria-hidden="true">
        <p className="f-head -mb-[0.2em] flex items-end gap-[0.03em] overflow-hidden pb-[0.2em] text-[clamp(3.6rem,18vw,17.6rem)] font-bold leading-[0.82] tracking-[-0.045em] text-brand">
          <span data-wm-part className="inline-block">
            <Mark heavy className="h-[0.74em] w-auto" />
          </span>
          <span data-wm-part className="inline-block">gwasheng</span>
        </p>
      </div>

      <div className="relative" style={{ perspective: "1400px" }}>
        {/* floating cards (desktop) */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          {CARDS.map((c) => (
            <div key={c.label} data-card data-depth={c.depth} data-x={c.x} className="absolute will-change-transform" style={{ left: `${c.x}%`, top: `${c.y}%`, width: `${c.w}%`, transformStyle: "preserve-3d" }}>
              <figure className="will-change-transform" style={{ transform: `rotate(${c.r}deg)` }}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] shadow-[0_30px_60px_-30px_rgba(18,54,58,.55)]">
                  <Image src={c.src} alt={c.alt} fill sizes="14vw" className="object-cover" style={{ objectPosition: c.pos }} />
                </div>
                <figcaption className="mt-2.5 text-center leading-tight">
                  <span className="block text-[14px] font-semibold">{c.label}</span>
                  <span className="block text-[12px] text-muted">{c.note}</span>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>

        {/* the words, centred */}
        <div className="wrap relative flex min-h-[calc(100svh-8.5rem-clamp(3.3rem,14.4vw,14rem))] flex-col items-center justify-center py-14 text-center lg:min-h-[38rem]">
          <h1 id="hero-heading" className="max-w-[16ch] text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.02]">
            <SplitWords>{HEADING}</SplitWords>
          </h1>
          <p data-up className="mt-6 max-w-lg text-[clamp(17px,1.35vw,19px)] text-muted">
            {SUB}
          </p>
          <div data-up className="mt-9 flex flex-wrap justify-center gap-3">
            <Button href="/contact#book" size="lg">
              Request a visit
            </Button>
            <Button href={`tel:${SITE.phone.tel}`} variant="ghost" size="lg">
              Call {SITE.phone.display}
            </Button>
          </div>
          <p data-up className="mt-6 text-[15px] text-muted">
            <span className="font-semibold text-foreground">4.1</span> from 18 Google reviews &middot; &ldquo;Explains everything and gives a chance for questions.&rdquo; {/* real Google rating and review; CONFIRM */}
          </p>
        </div>

        {/* phones: the same cards as a swipeable row */}
        <ul className="flex snap-x gap-3 overflow-x-auto px-(--gutter) pb-12 [scrollbar-width:none] lg:hidden">
          {CARDS.map((c, i) => (
            <li key={c.label} data-up className="w-[42vw] max-w-[12rem] shrink-0 snap-start" style={{ transform: `rotate(${i % 2 ? 2.5 : -2.5}deg)` }}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[14px]">
                <Image src={c.src} alt={c.alt} fill sizes="42vw" className="object-cover" style={{ objectPosition: c.pos }} />
              </div>
              <p className="mt-2 text-center text-[14px] font-semibold leading-tight">{c.label}</p>
              <p className="text-center text-[12px] text-muted">{c.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
