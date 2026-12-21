"use client";

/* ==================================================================
   06 YOUR FIRST VISIT
   ------------------------------------------------------------------
   <FirstVisit />  id="first-visit"

   The dial. On every screen size the section fills the screen on the dark
   teal and pins: the whole visit sits inside one large circle, a sage
   ring fills around it as you scroll, and each step lights up on the
   ring and takes the centre of the circle in turn. A photo of that
   moment sits behind the centre, softly. On phones the heading sits
   above the dial. Under reduced motion (and on screens too short to
   hold the dial, like a phone on its side) the steps are a plain list
   on the same dark ground.
   Ends with a link to the Mooi Street page.
   Client reference: kopp "How it works: Dial".

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { VISIT_STEPS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Your first visit, step by step";
const TEXT = "So you know exactly what will happen before you arrive.";
const SHORT = ["Book", "Talk", "See", "Decide"];
const PHOTOS = [
  { src: "/photos/model-talk-sm.jpg", pos: "60% 40%" },
  { src: "/photos/model-chat-sm.jpg", pos: "40% 40%" },
  { src: "/photos/model-crown-sm.jpg", pos: "50% 40%" },
  { src: "/photos/screen-scan-sm.jpg", pos: "50% 40%" },
];
// Any screen tall enough for the dial: phones, tablets and desktops
const TALL = "(min-height: 560px)";
const R = 46; // ring radius in the 100x100 dial
const LEN = 2 * Math.PI * R;

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function FirstVisit() {
  const ref = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);
  // The dial layout from the first paint, so the page doesn't change height (and jump) when the pin starts.
  const [pinned, setPinned] = useState(true);
  useEffect(() => {
    if (matchMedia(TALL).matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const f = requestAnimationFrame(() => setPinned(false)); // the plain list
    return () => cancelAnimationFrame(f);
  }, []);
  const n = VISIT_STEPS.length;

  useGsap(ref, (root) => {
    const mm = gsap.matchMedia();
    mm.add(TALL, () => {
      setPinned(true);
      const ring = root.querySelector("[data-ring]");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.querySelector("[data-stage]"),
          start: "top top",
          end: () => `+=${innerHeight * n * 0.8}`,
          pin: true,
          scrub: 0.4,
          onUpdate: (s) => setActive(Math.min(n - 1, Math.floor(s.progress * n * 0.999))),
        },
      });
      tl.fromTo(ring, { strokeDashoffset: LEN }, { strokeDashoffset: 0, ease: "none" });
      return () => {
        setPinned(false);
        setActive(0);
      };
    });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 30, stagger: 0.08, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 75%", once: true } });
    return () => mm.revert();
  });

  return (
    <section ref={ref} id="first-visit" aria-labelledby="visit-h" className="bg-header-background text-white">
      <div data-stage className={`wrap relative grid ${pinned ? "h-svh content-center gap-6 pt-14 sm:gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-12 lg:pt-0" : "gap-12 py-section"}`}>
        <div>
          <h2 id="visit-h" data-up className={`${pinned ? "text-[clamp(1.9rem,4.6vw,4.4rem)]" : "text-[clamp(2.4rem,4.6vw,4.4rem)]"} tracking-[-0.035em]`}>
            Your first visit, <span className="text-[#9fcab4]">step by step</span>
          </h2>
          <p data-up className={`max-w-sm text-white/80 ${pinned ? "mt-3 text-[16px] sm:mt-5 sm:text-[18px]" : "mt-5 text-[18px]"}`}>
            {TEXT}
          </p>
          <div data-up className={pinned ? "mt-5 sm:mt-9" : "mt-9"}>
            <Button href="/mooi-street" variant="light">
              Contact the practice
            </Button>
          </div>
          <span className="sr-only">{TITLE}</span>
        </div>

        {/* The dial (wide screens) */}
        <div className={`relative mx-auto aspect-square w-[min(36rem,52svh,100%)] lg:w-[min(36rem,72svh)] ${pinned ? "" : "hidden"}`} aria-hidden="true">
            <div className="absolute inset-[9%] overflow-hidden rounded-full">
              {PHOTOS.map((p, i) => (
                <Image key={p.src} src={p.src} alt="" fill sizes="36rem" className={`object-cover transition-[opacity,transform] duration-1000 ease-site ${i === active ? "scale-100 opacity-30" : "scale-110 opacity-0"}`} style={{ objectPosition: p.pos }} />
              ))}
            </div>
            <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90">
              <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="0.8" />
              <circle data-ring cx="50" cy="50" r={R} fill="none" stroke="#9fcab4" strokeWidth="1.6" strokeLinecap="round" strokeDasharray={LEN} strokeDashoffset={LEN} />
            </svg>
            {SHORT.map((s, i) => {
              const a = (i / n) * Math.PI * 2 - Math.PI / 2;
              const on = i <= active;
              return (
                <span key={s} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + R * Math.cos(a)}%`, top: `${50 + R * Math.sin(a)}%` }}>
                  <span className={`block size-4 rounded-full border-2 transition-colors duration-500 ${on ? "border-[#9fcab4] bg-[#9fcab4]" : "border-white/40 bg-header-background"}`} />
                  <span className={`absolute left-1/2 top-6 -translate-x-1/2 whitespace-nowrap text-[13px] sm:text-[14px] font-semibold transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-45"}`}>{s}</span>
                </span>
              );
            })}
            <div className="absolute inset-[22%] grid place-items-center text-center">
              {VISIT_STEPS.map((s, i) => (
                <div key={s.title} className={`col-start-1 row-start-1 transition-[opacity,transform,filter] duration-700 ease-site ${i === active ? "translate-y-0 opacity-100 blur-0" : i < active ? "-translate-y-6 opacity-0 blur-sm" : "translate-y-6 opacity-0 blur-sm"}`}>
                  <p className="f-head text-[clamp(1.3rem,3.2vw,3rem)] font-semibold leading-[1.02] tracking-[-0.03em]">{s.title}</p>
                  <p className="mx-auto mt-2 max-w-[20rem] text-[14px] leading-[1.45] text-white/85 sm:mt-4 sm:text-[17px] sm:leading-[1.5]">{s.text}</p>
                </div>
              ))}
            </div>
        </div>

        {/* The same steps as a list (phones, reduced motion, and screen readers) */}
        <ol className={pinned ? "sr-only" : "grid gap-10"}>
          {VISIT_STEPS.map((s, i) => (
            <li data-up key={s.title} className="grid grid-cols-[3.25rem_1fr] gap-5">
              <span aria-hidden="true" className="relative size-[3.25rem]">
                <svg viewBox="0 0 100 100" className="size-full -rotate-90">
                  <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="6" />
                  <circle cx="50" cy="50" r="44" fill="none" stroke="#9fcab4" strokeWidth="6" strokeLinecap="round" strokeDasharray={2 * Math.PI * 44} strokeDashoffset={2 * Math.PI * 44 * (1 - (i + 1) / n)} />
                </svg>
              </span>
              <div>
                <h3 className="text-[clamp(1.6rem,6vw,2.1rem)] tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-2 text-[17px] text-white/85">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
