"use client";

/* ==================================================================
   07 PATIENT REVIEWS
   ------------------------------------------------------------------
   <Reviews />  id="reviews"

   One big number and one real sentence, no card. The Google rating
   is set enormous across the dark teal, with a photo of the practice
   showing through the figures; as you scroll the photo drifts inside
   the numbers. Beside it the patient's words are set large and fill
   in from pale to white as you read down.
   Only genuine reviews with their source; none are ever written for
   the practice.
   Client reference: kopp "Testimonials: Stat cards", footers "Hover
   image" (photo inside letters).

   TO CONFIRM: the rating, count and wording were read from the
   practice's Google listing; check they still stand, and add more
   real reviews with the reviewer's permission.
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";

const REVIEW = { text: "Explains everything and gives a chance for questions.", source: "Google review" };
const RATING = { score: "4.1", count: "18 reviews on Google" };
const GOOGLE = "https://www.google.com/maps/search/?api=1&query=Ngwasheng+Dental+11+Mooi+Street+Welkom";
const FILL = "/photos/smile-photo.jpg";

export default function Reviews() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    gsap.fromTo(root.querySelector("[data-score]"), { backgroundPosition: "50% 0%" }, { backgroundPosition: "50% 100%", ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(root.querySelector("[data-score]"), { yPercent: 30, autoAlpha: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: root, start: "top 70%", once: true } });
    gsap.fromTo(root.querySelectorAll("[data-fill]"), { opacity: 0.2 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: root.querySelector("blockquote"), start: "top 80%", end: "bottom 55%", scrub: 0.5 } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root.querySelector("blockquote"), start: "top 70%", once: true } });
  });

  return (
    <section ref={ref} id="reviews" aria-labelledby="reviews-h" className="overflow-hidden bg-header-background py-[clamp(5rem,11vw,9rem)] text-white">
      <h2 id="reviews-h" className="sr-only">
        What patients say
      </h2>
      <div className="wrap grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <p>
          <span
            data-score
            aria-label={`${RATING.score} out of 5`}
            className="f-head block bg-cover bg-clip-text text-[clamp(10rem,30vw,26rem)] font-bold leading-[0.78] tracking-[-0.06em] text-transparent [-webkit-background-clip:text]" /* taste-skill-ignore: a real photo inside the figures, not a gradient */
            style={{ backgroundImage: `url(${FILL})`, backgroundSize: "cover", backgroundPosition: "50% 30%" }}
          >
            {RATING.score}
          </span>
          <span className="mt-4 block text-[18px] text-white/75">out of 5, from {RATING.count}</span>
        </p>

        <blockquote className="pb-6">
          <p className="f-head text-[clamp(2rem,3.6vw,3.3rem)] font-semibold leading-[1.1] tracking-[-0.025em]">
            <span className="sr-only">{REVIEW.text}</span>
            <span aria-hidden="true">
              <span data-fill className="text-[#9fcab4]">&ldquo;</span>
              {REVIEW.text.split(" ").map((w, i) => (
                <span key={i}>
                  <span data-fill>{w}</span>{" "}
                </span>
              ))}
              <span data-fill className="text-[#9fcab4]">&rdquo;</span>
            </span>
          </p>
          <footer data-up className="mt-6 text-[17px] text-white/75">
            A patient, {REVIEW.source}
          </footer>
          <div data-up className="mt-8">
            <Button href={GOOGLE} external variant="light">
              Read the reviews
            </Button>
          </div>
        </blockquote>
      </div>
    </section>
  );
}
