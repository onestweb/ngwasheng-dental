"use client";

/* ==================================================================
   01 HERO
   ------------------------------------------------------------------
   Where it sits:
     import Hero from "@/components/home/hero/Hero";
     <Hero />   first on the home page

   After the client's reference (a BrandLyft hero on Pinterest), made
   Ngwasheng's own: under the promise, a row of tooth-shaped photo
   frames (the logo's tooth) walks sideways endlessly, one following
   the other with no stops. The row bends like the inside of a
   cylinder: frames at the edges are larger and turned in, frames in
   the middle face you. Away from the middle the teeth are see-through
   and grey; each one comes into full colour as it passes the centre.

   One loop on GSAP's ticker places every frame (transform, opacity
   and a grayscale filter only). Reduced motion: the row stands
   still, all in colour.

   Sections in this file:
     1. CONTENT
     2. ROW (the endless tooth row)
     3. SECTION
   ================================================================== */

import Image from "next/image";
import { useEffect, useRef } from "react";
import Button from "@/components/buttons/Button";
import { NTOOTH } from "@/components/ui/brand/Logo";
import { gsap, revealUp, revealWords, SplitWords, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const KICKER = "Welkom's dentist who explains everything";
const HEADING = "Every step, explained.";
const SUB = "General dentistry at 11 Mooi Street. What we found, your options and their costs, in plain words before anything is done.";
const PHOTOS = [
  { src: "hygienist-explaining", alt: "A patient being talked through her treatment", pos: "62% 40%" },
  { src: "smile-photo", alt: "A dentist photographing a patient's smile", pos: "55% 35%" },
  { src: "patient-chair-view", alt: "A patient in the dental chair", pos: "60% 50%" },
  { src: "two-dentists-scan", alt: "Two dentists explaining a scan", pos: "50% 40%" },
  { src: "dentist-loupes", alt: "A dentist working with magnifying loupes", pos: "45% 40%" },
  { src: "dentist-patient-light", alt: "A relaxed patient in the chair", pos: "62% 40%" },
  { src: "face-shield-exam", alt: "A dentist examining a patient", pos: "50% 30%" },
  { src: "braces-closeup", alt: "A close look at a patient's teeth", pos: "50% 40%" },
  { src: "microscope-treatment", alt: "Treatment under a dental microscope", pos: "50% 30%" },
  { src: "surgery-room-team", alt: "The treatment room", pos: "45% 50%" },
];
const SPEED = 38; // px per second, left to right
const W = "clamp(118px,12.5vw,200px)"; // one tooth's width

/* ==================================================================
   2. ROW
   ================================================================== */
function ToothRow() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    const items = Array.from(row.querySelectorAll<HTMLElement>("[data-tooth]"));
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let offset = 0;

    const place = () => {
      const width = row.clientWidth;
      const w = items[0].offsetWidth;
      const step = w + Math.max(14, w * 0.14);
      const loop = step * items.length; // the whole row, wrapped endlessly
      items.forEach((el, i) => {
        let x = (i * step + offset) % loop;
        if (x < 0) x += loop;
        x -= loop / 2 - width / 2 + w / 2; // centre the loop on the row
        const c = (x + w / 2 - width / 2) / (width / 2); // -1 left edge, 0 middle, 1 right edge
        const d = Math.min(Math.abs(c), 1.4);
        const colour = Math.max(0, 1 - Math.max(0, d - 0.12) / 0.55); // 1 in the middle, 0 at the sides
        el.style.transform = `translate3d(${x}px,0,0) rotateY(${-c * 26}deg) scale(${1 + d * 0.22})`;
        el.style.opacity = String(still ? 1 : 0.28 + colour * 0.72);
        el.style.filter = still ? "none" : `grayscale(${1 - colour})`;
        el.style.zIndex = String(100 - Math.round(d * 50));
      });
    };

    place();
    addEventListener("resize", place);
    if (still) return () => removeEventListener("resize", place);
    const tick = (_t: number, delta: number) => {
      offset += (SPEED * Math.min(delta, 64)) / 1000;
      place();
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      removeEventListener("resize", place);
    };
  }, []);

  return (
    <div ref={ref} className="relative w-full overflow-hidden [perspective:1100px]" style={{ height: `calc(${W} * 98 / 68 * 1.32)` }}>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          {/* the logo tooth (x 26-94, y 9-107) scaled to each frame's own box */}
          <clipPath id="tooth-frame" clipPathUnits="objectBoundingBox">
            <path d={NTOOTH} transform="scale(0.0147059 0.0102041) translate(-26 -9)" />
          </clipPath>
        </defs>
      </svg>
      {PHOTOS.map((p, i) => (
        <div key={p.src} data-tooth className="absolute left-0 top-1/2 aspect-[68/98] will-change-transform" style={{ width: W, marginTop: `calc(${W} * 98 / 68 / -2)`, clipPath: "url(#tooth-frame)" }}>
          <Image src={`/photos/${p.src}-sm.jpg`} alt={p.alt} fill priority={i < 6} sizes="200px" className="object-cover" style={{ objectPosition: p.pos }} />
        </div>
      ))}
    </div>
  );
}

/* ==================================================================
   3. SECTION
   ================================================================== */
export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const tl = gsap.timeline({ delay: 0.1 });
    tl.add(revealWords(root.querySelectorAll("[data-word]")), 0.1)
      .add(revealUp(root.querySelectorAll("[data-up]")), 0.35)
      .from(root.querySelector("[data-row]"), { autoAlpha: 0, duration: 1.4, ease: "power2.out" }, 0.3);
  });

  return (
    <section ref={ref} id="hero" aria-labelledby="hero-heading" className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-header-background pb-12 pt-36 text-white max-md:pt-32">
      <div className="wrap text-center">
        <p data-up className="text-[clamp(1.1rem,1.7vw,1.45rem)] font-medium italic text-[#b9dccb]">
          {KICKER}
        </p>
        <h1 id="hero-heading" className="mt-2 text-[clamp(2.9rem,7vw,6.6rem)] leading-[0.95] tracking-[-0.04em]">
          <SplitWords>{HEADING}</SplitWords>
        </h1>
        <p data-up className="mx-auto mt-5 max-w-xl text-[clamp(16px,1.25vw,18px)] text-white/85">
          {SUB}
        </p>
      </div>

      <div data-row className="mt-6">
        <ToothRow />
      </div>

      <div data-up className="wrap mt-6 flex flex-wrap justify-center gap-3">
        <Button href="/contact#book" variant="light" size="lg">
          Request a visit
        </Button>
        <Button href={`tel:${SITE.phone.tel}`} variant="sage" size="lg">
          Call {SITE.phone.display}
        </Button>
      </div>
    </section>
  );
}
