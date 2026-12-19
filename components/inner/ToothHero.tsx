"use client";

/* ==================================================================
   TOOTH HERO (the opening of every inner page)
   ------------------------------------------------------------------
   <ToothHero title="..." text="..." photo={...} />

   Ngwasheng's mark is a tooth drawn as an N, and the home page walks
   a row of tooth-shaped photo frames across the screen. Every inner
   page opens on one of those frames, large, on the deep teal: the
   photograph sits inside the tooth outline, which draws itself in
   sage first and then fills. The title arrives word by word beside
   it, the way the dentist explains: one plain word at a time. On
   scroll the tooth tilts back a little. id="hero" keeps the navbar
   see-through over it.
   ================================================================== */

import { useRef, type ReactNode } from "react";
import { NTOOTH } from "@/components/ui/brand/Logo";
import { gsap, useGsap } from "@/components/ui/motion/motion";

type Props = { title: string; text: string; photo: { src: string; alt: string; pos?: string }; children?: ReactNode };

export default function ToothHero({ title, text, photo, children }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const words = title.split(" ");

  useGsap(ref, (root) => {
    const outline = root.querySelector<SVGPathElement>("[data-outline]");
    const len = outline?.getTotalLength() ?? 600;
    const tl = gsap.timeline({ delay: 0.15 });
    tl.fromTo(outline, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" })
      .from(root.querySelector("[data-fill]"), { autoAlpha: 0, scale: 0.92, duration: 0.9, ease: "power3.out" }, "-=0.35")
      .from(root.querySelectorAll("[data-w]"), { autoAlpha: 0, y: 14, duration: 0.5, ease: "power2.out", stagger: 0.12 }, 0.3)
      .from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 16, duration: 0.8, ease: "power3.out", stagger: 0.08 }, "-=0.3");
    gsap.to(root.querySelector("[data-tooth]"), { rotate: -6, yPercent: 8, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } });
  });

  return (
    <section ref={ref} id="hero" aria-labelledby="page-h" className="overflow-hidden bg-header-background pb-[clamp(3rem,6vw,5rem)] pt-32 text-white lg:pt-36">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <h1 id="page-h" className="text-[clamp(2.6rem,5.6vw,5.2rem)] font-semibold leading-[1] tracking-[-0.035em]">
            {words.map((w, i) => (
              <span key={i} data-w className="inline-block pr-[0.25em]">
                {w}
              </span>
            ))}
          </h1>
          <p data-up className="mt-7 max-w-lg text-[19px] text-white/85">
            {text}
          </p>
          {children && (
            <div data-up className="mt-9">
              {children}
            </div>
          )}
        </div>
        <div data-tooth className="relative mx-auto w-full max-w-[19rem] lg:max-w-[22rem]">
          <svg viewBox="26 9 68 98" className="w-full overflow-visible" role="img" aria-label={photo.alt}>
            <defs>
              <clipPath id="hero-tooth">
                <path d={NTOOTH} />
              </clipPath>
            </defs>
            <g data-fill style={{ transformOrigin: "60px 58px" }}>
              <image href={photo.src} x="10" y="5" width="100" height="106" preserveAspectRatio="xMidYMid slice" clipPath="url(#hero-tooth)" />
            </g>
            <path data-outline d={NTOOTH} fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </section>
  );
}
