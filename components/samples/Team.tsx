"use client";

/* ==================================================================
   THE TEAM (About Us)
   ------------------------------------------------------------------
   <Team />  id="team"

   Each portrait sits inside the tooth from the logo. The teeth tip
   upright one after another as the row scrolls in, and the portrait
   moves gently inside. Stand-in photos and names (lib/samples.ts).
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import { NTOOTH } from "@/components/ui/brand/Logo";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { TEAM } from "@/lib/samples";

export default function Team() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-person]").forEach((p, i) => {
      gsap.fromTo(p.querySelector("[data-tooth]"), { rotate: i % 2 ? 16 : -16, yPercent: 18, scale: 0.8 }, { rotate: 0, yPercent: 0, scale: 1, ease: "power2.out", scrollTrigger: { trigger: p, start: "top 95%", end: "top 40%", scrub: 0.6 } });
      gsap.fromTo(p.querySelector("img"), { yPercent: 4, scale: 1.26 }, { yPercent: 12, scale: 1.26, ease: "none", scrollTrigger: { trigger: p, start: "top bottom", end: "bottom top", scrub: true } });
    });
  });

  return (
    <section ref={ref} id="team" aria-labelledby="team-h" className="overflow-hidden py-section">
      <div className="wrap">
        <h2 id="team-h" className="text-[clamp(2.6rem,6.4vw,6rem)] leading-[0.95] tracking-[-0.045em] text-brand">
          Ask any of us
        </h2>
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <clipPath id="team-tooth" clipPathUnits="objectBoundingBox">
            <path d={NTOOTH} transform="scale(0.0147059 0.0102041) translate(-26 -9)" />
          </clipPath>
        </svg>
        <ul className="mt-14 grid gap-16 md:grid-cols-3 md:gap-8 lg:gap-14">
          {TEAM.map((p) => (
            <li key={p.name} data-person>
              <div data-tooth className="mx-auto aspect-[68/98] w-[min(80%,20rem)] md:w-full">
                <div className="relative size-full overflow-hidden bg-surface" style={{ clipPath: "url(#team-tooth)" }}>
                  <Image src={p.photo} alt={`Stand-in portrait: ${p.role.toLowerCase()}`} fill sizes="(min-width:768px) 30vw, 20rem" className="object-cover" style={{ objectPosition: p.pos }} />
                </div>
              </div>
              <h3 className="mt-7 text-[clamp(1.7rem,2.6vw,2.4rem)] leading-tight tracking-[-0.03em]">{p.name}</h3>
              <p className="mt-1 text-[17px] font-semibold text-brand">{p.role}</p>
              <p className="mt-3 text-[17px] leading-[1.55]">{p.text}</p>
              <p className="mt-2 text-[14px] text-muted">{p.photo.includes("/dentist") ? "Sample photo" : "Sample profile"}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
