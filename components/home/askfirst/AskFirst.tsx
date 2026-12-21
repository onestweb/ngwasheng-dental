"use client";

/* ==================================================================
   ASK FIRST
   ------------------------------------------------------------------
   <AskFirst />  id="ask-first"

   One big word and one sentence, no card. "Ask" is set enormous across
   the dark teal with a photograph showing through the letters; as you
   scroll the photo drifts inside them. Beside it the sentence fills in
   from pale to white as you read down. A quiet link leads to the
   practice's own Google listing: no rating or review is repeated here.
   Client reference: kopp footers "Hover image" (photo inside letters).
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";

const WORD = "Ask";
const LINE = "what it is, why you might need it, and what else you could do.";
const GOOGLE = "https://www.google.com/maps/search/?api=1&query=Ngwasheng+Dental+11+Mooi+Street+Welkom";
const FILL = "/photos/model-laugh.jpg";

export default function AskFirst() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const word = root.querySelector("[data-big]");
    const line = root.querySelector("[data-line]");
    gsap.fromTo(word, { backgroundPosition: "50% 0%" }, { backgroundPosition: "50% 100%", ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(word, { yPercent: 30, autoAlpha: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: root, start: "top 70%", once: true } });
    gsap.fromTo(root.querySelectorAll("[data-fill]"), { opacity: 0.2 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: line, start: "top 80%", end: "bottom 55%", scrub: 0.5 } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: line, start: "top 70%", once: true } });
  });

  return (
    <section ref={ref} id="ask-first" aria-labelledby="ask-first-h" className="overflow-hidden bg-header-background py-section text-white">
      <div className="wrap grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <h2 id="ask-first-h">
          <span className="sr-only">
            {WORD} {LINE}
          </span>
          <span
            data-big
            aria-hidden="true"
            className="f-head block bg-cover bg-clip-text pb-[0.06em] text-[clamp(9rem,25vw,22rem)] font-bold leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-background-clip:text]" /* taste-skill-ignore: a real photo inside the letters, not a gradient */
            style={{ backgroundImage: `url(${FILL})`, backgroundSize: "cover", backgroundPosition: "50% 30%" }}
          >
            {WORD}
          </span>
        </h2>

        <div className="pb-4">
          <p data-line aria-hidden="true" className="f-head text-[clamp(2rem,3.6vw,3.3rem)] font-semibold leading-[1.1] tracking-[-0.025em]">
            {LINE.split(" ").map((w, i) => (
              <span key={i}>
                <span data-fill>{w}</span>{" "}
              </span>
            ))}
          </p>
          <div data-up className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button href="/#ask" variant="light">
              Ask a question
            </Button>
            <a href={GOOGLE} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-[16px] font-semibold text-white/85 underline underline-offset-[6px]">
              Read the reviews on Google
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
