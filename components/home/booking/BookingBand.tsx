"use client";

/* ==================================================================
   FINAL APPOINTMENT CTA (ends every page)
   ------------------------------------------------------------------
   <BookingBand />
   <BookingBand title="..." text="..." photo={...} />

   No split box: a photo opens out of a small rounded window in the
   middle of the page until it fills the whole width (scrubbed to the
   scroll), the teal deepens over it, and the invitation sits on top
   in large white type with the phone number as big as the heading.
   Buttons for WhatsApp and the Mooi Street page.
   Client references: kopp "Footers: Background reveal" and heroes
   "CoMinVi expanding frame".
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, revealWords, SplitWords, useGsap } from "@/components/ui/motion/motion";
import { CTA, SITE, whatsappHref } from "@/components/ui/site";

type Props = { title?: string; text?: string; photo?: { src: string; alt: string; pos?: string } };

export default function BookingBand({
  title = "Bring your questions.",
  text = "Request a visit and tell us what you would like explained. The practice will confirm your time.",
  photo = { src: "/photos/model-crown.jpg", alt: "A dentist at work with magnifying loupes", pos: "45% 40%" },
}: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const frame = root.querySelector("[data-frame]");
    gsap.fromTo(frame, { clipPath: "inset(18% 22% 18% 22% round 40px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: root, start: "top 90%", end: "top 15%", scrub: 0.6 } });
    gsap.fromTo(root.querySelector("[data-frame] img"), { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: root, start: "top 90%", end: "bottom top", scrub: true } });
    gsap.fromTo(root.querySelector("[data-shade]"), { opacity: 0.15 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: root, start: "top 60%", end: "top 15%", scrub: true } });
    const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: "top 30%", once: true } });
    tl.add(revealWords(root.querySelectorAll("[data-word]")), 0).from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 26, stagger: 0.1, duration: 1, ease: "power3.out" }, 0.25);
  });

  return (
    <section ref={ref} id="book-now" aria-labelledby="book-now-h" className="relative isolate min-h-[clamp(36rem,92svh,56rem)] overflow-hidden text-white">
      <div data-frame className="absolute inset-0 -z-10">
        <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: photo.pos }} />
        <div data-shade className="absolute inset-0 bg-[color-mix(in_oklch,var(--header-background)_78%,transparent)]" />
      </div>

      <div className="wrap flex min-h-[inherit] flex-col justify-end py-section">
        <h2 id="book-now-h" className="max-w-[14ch] text-[clamp(3.2rem,9vw,8.5rem)] leading-[0.92] tracking-[-0.045em]">
          <SplitWords>{title}</SplitWords>
        </h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p data-up className="max-w-md text-[19px] text-white/85">
              {text}
            </p>
            <div data-up className="mt-7 flex flex-wrap gap-3">
              <Button href={CTA.href} variant="sage" size="lg">
                {CTA.label}
              </Button>
              <Button href={whatsappHref("Hi Ngwasheng Dental, I have a question.")} external variant="light" size="lg">
                Ask on WhatsApp
              </Button>
            </div>
          </div>
          <a data-up href={`tel:${SITE.phone.tel}`} className="f-head inline-block py-2 text-[clamp(2.4rem,5.6vw,5.2rem)] font-semibold leading-none tracking-[-0.03em] text-[#bfe0cf] transition-colors hover:text-white tnum">
            {SITE.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
