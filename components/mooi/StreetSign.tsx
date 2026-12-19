"use client";

/* ==================================================================
   11 MOOI STREET (mooi-street page)
   ------------------------------------------------------------------
   <StreetSign />  id="find-us"

   The address the way you'd spot it from the car: a big street-name
   plate ("MOOI ST") and a house-number plate ("11") that swing down
   on their brackets as the section scrolls in. Beside them, the map,
   the open line, the number, and the week's hours as plain rows with
   today in sage.

   TO CONFIRM: hours (demo values in SITE.hours) and the landmark.
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { useOpenState } from "@/components/ui/openstatus/useOpenState";
import { SITE } from "@/components/ui/site";
import { WEEK } from "@/lib/hours";

export default function StreetSign() {
  const ref = useRef<HTMLElement | null>(null);
  const open = useOpenState();
  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-plate]"), { rotateX: -95, transformOrigin: "50% 0%", duration: 1.2, ease: "elastic.out(1, 0.55)", stagger: 0.15, scrollTrigger: { trigger: root, start: "top 75%", once: true } });
  });

  return (
    <section ref={ref} id="find-us" aria-labelledby="mooi-h" className="py-section">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <h2 id="mooi-h" className="sr-only">
            Find us at 11 Mooi Street
          </h2>
          <div className="flex flex-wrap items-start gap-4 [perspective:900px]">
            <p data-plate className="rounded-[10px] bg-brand px-7 py-5 text-[clamp(2.6rem,6vw,4.8rem)] font-bold uppercase leading-none tracking-[0.02em] text-white">
              Mooi St
            </p>
            <p data-plate className="grid size-[clamp(5rem,10vw,7.5rem)] place-items-center rounded-full bg-accent text-[clamp(2.4rem,5vw,3.8rem)] font-bold text-header-background">
              11
            </p>
          </div>
          <p className="mt-8 text-[clamp(1.3rem,2vw,1.6rem)] font-medium">
            {SITE.addressLine}, {SITE.town}
          </p>
          <p className="mt-2 max-w-md text-[17px] text-muted">{SITE.landmark}.</p>
          {open && <p className="mt-6 text-[17px] font-semibold">{open.line}.</p>}
          <a href={`tel:${SITE.phone.tel}`} className="mt-1 block py-1 text-[clamp(2rem,3.4vw,2.8rem)] font-semibold tracking-[-0.02em] text-brand">
            {SITE.phone.display}
          </a>
          <dl className="mt-8 grid max-w-md gap-1">
            {WEEK.map((d, i) => (
              <div key={d.day} className={`grid grid-cols-[1fr_auto] gap-4 rounded-[12px] px-4 py-2.5 ${open?.today === i ? "bg-accent-light font-semibold" : ""}`}>
                <dt className="text-[17px]">{d.day}</dt>
                <dd className="tnum text-[17px]">{d.closed ? "Closed" : `${d.open} to ${d.close}`}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="grid content-start gap-6">
          <div className="aspect-[4/5] overflow-hidden rounded-[28px] bg-surface">
            <iframe title={`Map showing ${SITE.name}`} src={SITE.mapEmbed} loading="lazy" className="size-full border-0" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <div>
            <Button href={SITE.maps} external>
              Directions to Mooi Street
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
