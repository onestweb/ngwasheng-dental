"use client";

/* ==================================================================
   04 CARE AND SERVICES: folding rows
   ------------------------------------------------------------------
   <Services />  id="services"

   After the client's reference (kopp, "folding rows"), made
   Ngwasheng's own. What looks like a plain list of treatments
   unfolds like a folded letter, one at a time, as you scroll: the
   section holds still while each row opens in two leaves (a teal
   leaf with the promise, then a light leaf with the full
   explanation, the time it takes and a link), and the row before it
   folds shut again. The open row's name strip turns teal. On the
   left, a tooth-shaped window (the logo's tooth) shows a photo of
   whichever treatment is open. "Every step, explained", done as a
   list that explains itself.

   Only one row is open at a time, so the list never changes height
   and nothing below it jumps. Clicking a closed row scrolls to it;
   clicking an open one goes to that treatment on the Treatments, explained page.

   Phones and tablets get the same unfolding: there the heading
   scrolls away first and the list itself holds still under the
   header while the rows open one by one (the open row is sized to
   its words, so nothing is cut off). Screens too short for that (a
   phone on its side): every row is open and each leaf folds down into
   place as it comes into view. Reduced motion: every row open, still.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { NTOOTH } from "@/components/ui/brand/Logo";
import { getLenis, gsap, ScrollTrigger, useGsap } from "@/components/ui/motion/motion";
import SectionHeading from "@/components/ui/sectionheading/SectionHeading";
import { TREATMENTS, type Group } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Treatments, in plain words";
const TEXT = "Scroll, and each treatment unfolds with a short explanation.";
const SHOW: Record<string, { src: string; alt: string; pos?: string }> = {
  "check-up": { src: "/photos/model-brush-sm.jpg", alt: "A dentist examining a patient", pos: "50% 30%" },
  fillings: { src: "/photos/model-crown-sm.jpg", alt: "A dentist filling a tooth with magnifying loupes", pos: "45% 40%" },
  extractions: { src: "/photos/model-talk-2-sm.jpg", alt: "A patient in the chair", pos: "60% 50%" },
  "root-canal": { src: "/photos/screen-teeth-sm.jpg", alt: "Treatment under a dental microscope", pos: "50% 30%" },
  dentures: { src: "/photos/model-chat-sm.jpg", alt: "An older patient during an appointment", pos: "60% 40%" },
  children: { src: "/photos/model-laugh-sm.jpg", alt: "A smiling patient having photos taken of their teeth", pos: "50% 35%" },
};
// What each treatment is for, in a word or two
const KIND: Record<Group, string> = { prevention: "Prevention", repair: "Repair", pain: "Tooth pain", replace: "Missing teeth", appearance: "Appearance", children: "Children" };
const ITEMS = TREATMENTS.filter((t) => SHOW[t.id]);
const DESKTOP = "(min-width: 1024px) and (min-height: 720px)";
const TALL = "(min-height: 560px)"; // phones and tablets held upright
const UNDER_HEADER = 64; // where the list holds still on smaller screens, clear of the header
const smooth = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Services() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const mm = gsap.matchMedia();
    const rows = Array.from(root.querySelectorAll<HTMLElement>("[data-row]"));
    const pics = Array.from(root.querySelectorAll<HTMLElement>("[data-pic]"));

    /* the rows unfold one by one: on desktops the whole section holds still,
       on phones and tablets (compact) the list itself holds still under the header */
    const unfold = (compact: boolean) => {
      const stage = root.querySelector<HTMLElement>(compact ? "[data-rows]" : "[data-stage]")!;
      const n = rows.length;
      const parts = rows.map((row) => ({
        row,
        strip: row.querySelector<HTMLElement>("[data-strip]")!,
        panel: row.querySelector<HTMLElement>("[data-panel]")!,
        a: row.querySelector<HTMLElement>("[data-leaf='a']")!,
        b: row.querySelector<HTMLElement>("[data-leaf='b']")!,
        shadeA: row.querySelector<HTMLElement>("[data-shade='a']")!,
        shadeB: row.querySelector<HTMLElement>("[data-shade='b']")!,
      }));
      let H = 0;
      let HA = 0; // the teal leaf's share of the open height; the light leaf gets the rest

      const size = () => {
        const list = root.querySelector<HTMLElement>("[data-rows]")!;
        const strips = parts.reduce((s, p) => s + p.strip.offsetHeight, 0) + (n - 1) * 8;
        if (compact) {
          // each leaf as tall as the wordiest row needs (so nothing is cut), and no taller than the screen allows
          parts.forEach(({ panel, a, b }) => { panel.style.height = ""; a.style.height = ""; b.style.height = ""; a.style.position = ""; b.style.position = ""; });
          HA = Math.max(...parts.map(({ a }) => a.scrollHeight));
          const HB = Math.max(...parts.map(({ b }) => b.scrollHeight));
          H = Math.max(HA + 140, Math.min(HA + HB, innerHeight - UNDER_HEADER - 16 - strips));
        } else {
          H = Math.max(260, Math.min(400, innerHeight - 110 - strips - 110));
          HA = H / 2;
        }
        list.style.height = `${strips + H}px`;
        parts.forEach(({ panel, a, b }) => {
          panel.style.position = "relative";
          for (const leaf of [a, b]) {
            leaf.style.position = "absolute";
            leaf.style.insetInline = "0";
            leaf.style.height = `${leaf === a ? HA : H - HA}px`;
            leaf.style.transformOrigin = "50% 0";
          }
        });
      };

      const draw = (p: number) => {
        const seg = Math.min(n - 2, Math.floor(p));
        const f = smooth((p - seg - 0.2) / 0.6);
        parts.forEach((part, i) => {
          const o = i === seg ? 1 - f : i === seg + 1 ? f : 0;
          const theta = (Math.acos(o) * 180) / Math.PI; // a leaf tilted by theta shows o of its height
          part.panel.style.height = `${o * H}px`;
          part.panel.style.visibility = o < 0.01 ? "hidden" : "visible";
          part.a.style.transform = `rotateX(${-theta}deg)`;
          part.b.style.top = `${o * HA}px`;
          part.b.style.transform = `rotateX(${theta}deg)`;
          part.shadeA.style.opacity = String((1 - o) * 0.35);
          part.shadeB.style.opacity = String((1 - o) * 0.6);
          part.row.toggleAttribute("data-open", o > 0.5);
          if (pics[i]) pics[i].style.opacity = String(o);
        });
      };

      size();
      draw(0);
      const st = ScrollTrigger.create({
        trigger: stage,
        start: compact ? `top ${UNDER_HEADER}px` : "top top",
        end: () => `+=${(n - 1) * innerHeight * 0.75}`,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => draw(self.progress * (n - 1)),
        onRefresh: (self) => {
          size();
          draw(self.progress * (n - 1));
        },
      });

      // a closed row scrolls to its place; an open one follows its link
      const onClick = (e: MouseEvent) => {
        const strip = (e.target as HTMLElement).closest<HTMLElement>("[data-strip]");
        if (!strip) return;
        const i = parts.findIndex((p) => p.strip === strip);
        if (i < 0 || parts[i].row.hasAttribute("data-open")) return;
        e.preventDefault();
        const to = st.start + ((st.end - st.start) * i) / (n - 1);
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(to, { duration: 1.2 });
        else scrollTo({ top: to, behavior: "smooth" });
      };
      root.addEventListener("click", onClick);

      return () => {
        root.removeEventListener("click", onClick);
        root.querySelector<HTMLElement>("[data-rows]")!.style.height = "";
        parts.forEach(({ row, panel, a, b, shadeA, shadeB }) => {
          row.removeAttribute("data-open");
          for (const el of [panel, a, b, shadeA, shadeB]) el.removeAttribute("style");
        });
        pics.forEach((p, i) => (p.style.opacity = i === 0 ? "1" : "0"));
      };
    };

    mm.add({ full: DESKTOP, tall: TALL }, (ctx) => {
      const { full, tall } = ctx.conditions as { full: boolean; tall: boolean };
      if (full || tall) return unfold(!full);

      /* screens too short to hold the list: every row open, each leaf folds down into view */
      root.querySelectorAll<HTMLElement>("[data-leaf]").forEach((leaf) => {
        gsap.from(leaf, {
          rotateX: -75,
          transformOrigin: "50% 0",
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: leaf, start: "top 88%", once: true },
        });
      });
    });

    return () => mm.revert();
  });

  return (
    <section ref={ref} id="services" aria-labelledby="services-h" className="bg-white">
      <div data-stage className="wrap grid gap-12 py-section lg:min-h-[100svh] lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16 lg:py-0 lg:pt-24">
        {/* left: the heading, and a tooth window showing the open treatment */}
        <div className="lg:self-center">
          <SectionHeading id="services-h" title={TITLE} mark="plain words" text={TEXT} />
          <div className="relative mt-10 hidden aspect-[68/98] w-[clamp(150px,13vw,210px)] [@media(min-width:1024px)_and_(min-height:720px)]:block" aria-hidden="true">
            <svg width="0" height="0" className="absolute">
              <defs>
                <clipPath id="services-tooth" clipPathUnits="objectBoundingBox">
                  <path d={NTOOTH} transform="scale(0.0147059 0.0102041) translate(-26 -9)" />
                </clipPath>
              </defs>
            </svg>
            <div className="absolute inset-0" style={{ clipPath: "url(#services-tooth)" }}>
              {ITEMS.map((t, i) => (
                <div key={t.id} data-pic className="absolute inset-0" style={{ opacity: i === 0 ? 1 : 0 }}>
                  <Image src={SHOW[t.id].src} alt="" fill sizes="210px" className="object-cover" style={{ objectPosition: SHOW[t.id].pos }} />
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10">
            <Button href="/treatments" variant="ghost">
              All treatments
            </Button>
          </div>
        </div>

        {/* right: the folding rows */}
        <ul data-rows className="flex flex-col gap-2 [perspective:1600px]">
          {ITEMS.map((t) => (
            <li key={t.id} data-row className="group">
              <Link
                href={`/treatments#${t.id}`}
                data-strip
                className="flex min-h-12 items-center justify-between gap-4 rounded-[14px] px-5 py-2 sm:min-h-14 sm:gap-6 sm:px-6 sm:py-3 transition-[background-color,color,padding] duration-500 ease-site hover:pl-8 hover:text-brand group-data-[open]:rounded-b-none group-data-[open]:bg-header-background group-data-[open]:text-white"
              >
                <span className="f-head text-[clamp(1.3rem,2.4vw,2.2rem)] font-semibold leading-tight tracking-[-0.02em]">{t.name.replace(" and consultations", "")}</span>
                <span className="shrink-0 text-[15px] font-medium text-brand transition-colors duration-500 group-data-[open]:text-[#9fcab4]">{KIND[t.group]}</span>
              </Link>
              <div data-panel className="[transform-style:preserve-3d]">
                <div data-leaf="a" className="relative overflow-hidden bg-header-background px-5 pb-4 pt-1 text-white sm:px-6 sm:pb-6 sm:pt-2">
                  <p className="max-w-[30ch] text-[clamp(1.25rem,1.8vw,1.6rem)] font-medium leading-snug">{t.short}</p>
                  <span data-shade="a" aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black opacity-0" />
                </div>
                <div data-leaf="b" className="relative overflow-hidden rounded-b-[14px] bg-surface px-5 py-4 sm:p-6">
                  <p className="max-w-[58ch] text-[15px] leading-normal text-foreground sm:text-[16px] sm:leading-relaxed">{t.long}</p>
                  <Link href={`/treatments#${t.id}`} className="mt-2 inline-flex min-h-11 items-center gap-2 sm:mt-4 text-[15px] font-semibold text-brand underline-offset-4 hover:underline">
                    Read about {t.name.replace(" and consultations", "").toLowerCase()} <span aria-hidden="true">→</span>
                  </Link>
                  <span data-shade="b" aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black opacity-0" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
