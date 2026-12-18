"use client";

/* ==================================================================
   01 HERO
   ------------------------------------------------------------------
   Where it sits:
     import Hero from "@/components/home/hero/Hero";
     <Hero />   first on the home page

   After the client-approved "Casa Lunara" reference (supahero.io),
   made Ngwasheng's own: on a deep teal stage, photos are seen through
   windows cut in the shape of the logo's tooth (a big one in the
   middle, two half-cropped at the sides, like arches in a row). The
   promise sits large across the foot, with a soft italic line above.

   Autoloop, studied from Neutomni (details.so): one focal reel, and
   everything else still. The middle tooth is the reel: a new photo
   wipes in from the right every few seconds while each one pans
   slowly sideways, and a corner caption names what it shows. The
   side teeth change slowly, out of step. All movement is horizontal
   (client's call): wipes, pans and a soft sideways sway. Two live
   corners, Welkom time and the reel caption, make it feel alive without more
   motion. Scrolling slides the side teeth out. Reduced motion: still
   photos, no loop.

   Sections in this file:
     1. CONTENT
     2. WINDOW (one tooth-shaped window with its loop)
     3. SECTION
   ================================================================== */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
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
const P = (src: string, alt: string, pos = "50% 40%", caption = "") => ({ src: `/photos/${src}`, alt, pos, caption });
const WINDOWS = {
  centre: [
    P("hygienist-explaining.jpg", "A patient being talked through her treatment", "62% 40%", "Plain words"),
    P("smile-photo.jpg", "A dentist photographing a patient's smile", "55% 35%", "See what we see"),
    P("two-dentists-scan.jpg", "Two dentists explaining a scan", "50% 40%", "Your options, explained"),
    P("dentist-patient-light.jpg", "A relaxed patient in the chair", "62% 40%", "Check-ups"),
  ],
  left: [
    P("patient-chair-view-sm.jpg", "A patient in the dental chair", "60% 50%"),
    P("face-shield-exam-sm.jpg", "A dentist examining a patient", "50% 30%"),
    P("braces-closeup-sm.jpg", "A close look at a patient's teeth", "50% 40%"),
  ],
  right: [
    P("dentist-loupes-sm.jpg", "A dentist working with magnifying loupes", "45% 40%"),
    P("microscope-treatment-sm.jpg", "Treatment under a dental microscope", "50% 30%"),
    P("surgery-room-team-sm.jpg", "The treatment room", "45% 50%"),
  ],
};
type Photo = ReturnType<typeof P>;
const EVERY = 4200; // ms each photo shows in the middle reel; the side teeth take longer

/* Welkom time for the live corner, in the browser only (null until then) */
function useWelkomTime() {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-ZA", { timeZone: "Africa/Johannesburg", hour: "2-digit", minute: "2-digit", hour12: false });
    const tick = () => setT(f.format(new Date()));
    const frame = requestAnimationFrame(tick);
    const id = setInterval(tick, 20_000);
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(id);
    };
  }, []);
  return t;
}

/* ==================================================================
   2. WINDOW
   ================================================================== */
function ToothWindow({ id, photos, every, offset, priority = false, className = "", sizes, onChange }: { id: string; photos: Photo[]; every: number; offset: number; priority?: boolean; className?: string; sizes: string; onChange?: (i: number) => void }) {
  const [{ on, prev }, setStep] = useState({ on: 0, prev: -1 });
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const next = () => setStep((s) => ({ on: (s.on + 1) % photos.length, prev: s.on }));
    const start = setTimeout(() => {
      next();
      timer = setInterval(next, every);
    }, every + offset);
    return () => {
      clearTimeout(start);
      if (timer) clearInterval(timer);
    };
  }, [photos.length, every, offset]);
  useEffect(() => onChange?.(on), [on, onChange]);

  return (
    <div data-window={id} className={`absolute aspect-[68/98] ${className}`}>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          {/* the logo tooth (x 26-94, y 9-107) scaled to the window's own box */}
          <clipPath id={`tw-${id}`} clipPathUnits="objectBoundingBox">
            <path d={NTOOTH} transform="scale(0.0147059 0.0102041) translate(-26 -9)" />
          </clipPath>
        </defs>
      </svg>
      <div data-float className="absolute inset-0 overflow-hidden will-change-transform" style={{ clipPath: `url(#tw-${id})` }}>
        {photos.map((p, i) => {
          const isOn = i === on;
          const isPrev = i === prev;
          return (
            <div key={p.src} className={`absolute inset-0 ${isOn ? `z-20 ${prev >= 0 ? "reel-in" : ""}` : isPrev ? "z-10" : "invisible"}`} aria-hidden={!isOn}>
              <Image src={p.src} alt={isOn ? p.alt : ""} fill priority={priority && i === 0} sizes={sizes} className={`object-cover ${isOn || isPrev ? "hero-zoom" : ""}`} style={{ objectPosition: p.pos }} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ==================================================================
   3. SECTION
   ================================================================== */
export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(0);
  const time = useWelkomTime();

  useGsap(ref, (root) => {
    const tl = gsap.timeline({ delay: 0.1 });
    tl.from(root.querySelector('[data-window="centre"]'), { xPercent: 12, autoAlpha: 0, duration: 1.6, ease: "power3.out" }, 0)
      .from(root.querySelector('[data-window="left"]'), { xPercent: -20, autoAlpha: 0, duration: 1.6, ease: "power2.out" }, 0.2)
      .from(root.querySelector('[data-window="right"]'), { xPercent: 20, autoAlpha: 0, duration: 1.6, ease: "power2.out" }, 0.2)
      .add(revealWords(root.querySelectorAll("[data-word]")), 0.4)
      .add(revealUp(root.querySelectorAll("[data-up]")), 0.7);

    // a soft sideways sway, each tooth on its own rhythm
    root.querySelectorAll<HTMLElement>("[data-float]").forEach((el, i) => {
      gsap.to(el, { x: i === 2 ? 8 : -12, duration: 4 + i * 0.7, ease: "sine.inOut", yoyo: true, repeat: -1, delay: i * 0.5 });
    });

    // scroll: the side teeth slide out sideways, the middle one holds
    const st = { trigger: root, start: "top top", end: "bottom top", scrub: 0.6 };
    gsap.to(root.querySelector('[data-window="left"]'), { xPercent: -45, ease: "none", scrollTrigger: st });
    gsap.to(root.querySelector('[data-window="right"]'), { xPercent: 45, ease: "none", scrollTrigger: st });
  });

  return (
    <section ref={ref} id="hero" aria-labelledby="hero-heading" className="relative isolate min-h-[100svh] overflow-hidden bg-header-background text-white">
      {/* the row of tooth windows: two slow ones at the sides, the reel in the middle */}
      <div className="absolute inset-0 -z-10">
        <ToothWindow id="left" photos={WINDOWS.left} every={7000} offset={1800} className="-left-[14vw] top-[24%] w-[34vw] opacity-55 max-md:hidden" sizes="34vw" />
        <ToothWindow id="right" photos={WINDOWS.right} every={7000} offset={5200} className="-right-[14vw] top-[24%] w-[34vw] opacity-55 max-md:hidden" sizes="34vw" />
        <ToothWindow id="centre" photos={WINDOWS.centre} every={EVERY} offset={0} priority onChange={setShown} className="left-1/2 top-[11svh] w-[min(34vw,28rem)] -translate-x-1/2 max-md:top-[13svh] max-md:w-[56vw]" sizes="(min-width:768px) 34vw, 56vw" />
      </div>
      <div aria-hidden="true" /* taste-skill-ignore: neutral scrim under the headline over the photos */ className="absolute inset-x-0 bottom-0 -z-10 h-[58%] max-md:h-[72%] bg-[linear-gradient(to_top,rgba(0,0,0,.72)_0%,rgba(0,0,0,.45)_45%,rgba(0,0,0,0)_100%)]" />

      <div className="wrap relative flex min-h-[100svh] flex-col items-center justify-end pb-12 pt-40 text-center">
        <p data-up className="text-[clamp(1.15rem,1.9vw,1.55rem)] font-medium italic text-[#b9dccb]">
          {KICKER}
        </p>
        <h1 id="hero-heading" className="mt-2 text-[clamp(3rem,9.2vw,8.4rem)] leading-[0.95] tracking-[-0.04em]">
          <SplitWords>{HEADING}</SplitWords>
        </h1>
        <p data-up className="mt-5 max-w-xl text-[clamp(16px,1.3vw,18px)] text-white/85">
          {SUB}
        </p>
        <div data-up className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/contact#book" variant="light" size="lg">
            Request a visit
          </Button>
          <Button href={`tel:${SITE.phone.tel}`} variant="sage" size="lg">
            Call {SITE.phone.display}
          </Button>
        </div>

        {/* the two live corners (desktop): Welkom time, and what the reel is showing */}
        <div data-up className="absolute inset-x-0 bottom-12 hidden justify-between px-(--gutter) text-[15px] text-white/85 md:flex">
          <span className="tnum">{time ? `Welkom ${time}` : "Welkom"}</span>
          <span aria-hidden="true" className="overflow-hidden">
            <span key={shown} className="inline-block animate-[caption_.7s_var(--motion-ease)_both]">
              {WINDOWS.centre[shown].caption}
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
