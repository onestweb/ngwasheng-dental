/* ==================================================================
   07 PATIENT REVIEWS
   ------------------------------------------------------------------
   <Reviews />  id="reviews"

   One real review, set large on the left over the practice's Google
   rating, beside a photo of a patient being talked through her care.
   Only genuine reviews with their source; none are ever written for
   the practice.

   TO CONFIRM: the rating, count and wording were read from the
   practice's Google listing; check they still stand, and add more
   real reviews with the reviewer's permission.
   ================================================================== */

import Button from "@/components/buttons/Button";
import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import { SplitWords } from "@/components/ui/motion/motion";

const REVIEW = { text: "Explains everything and gives a chance for questions.", source: "Google review" };
const RATING = { score: "4.1", count: "18 reviews on Google" };
const GOOGLE = "https://www.google.com/maps/search/?api=1&query=Ngwasheng+Dental+11+Mooi+Street+Welkom";

export default function Reviews() {
  return (
    <Reveal id="reviews" labelledBy="reviews-h" className="bg-header-background py-[clamp(5rem,12vw,10rem)] text-white">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <div>
          <h2 id="reviews-h" className="sr-only">
            What patients say
          </h2>
          <div data-up className="flex flex-wrap items-end gap-8">
            <p>
              <span className="f-head block text-[clamp(5rem,11vw,9rem)] font-semibold leading-[0.85] tracking-[-0.04em]">{RATING.score}</span>
              <span className="text-white/75">out of 5, from {RATING.count}</span>
            </p>
          </div>
          <blockquote className="mt-10">
            <p className="f-head max-w-xl text-[clamp(1.5rem,2.6vw,2.25rem)] font-semibold leading-[1.2] tracking-[-0.01em]">
              <span aria-hidden="true" className="text-[#9fcab4]">&ldquo;</span>
              <SplitWords>{REVIEW.text}</SplitWords>
              <span aria-hidden="true" className="text-[#9fcab4]">&rdquo;</span>
            </p>
            <footer data-up className="mt-6 text-[17px] text-white/75">
              A patient, {REVIEW.source}
            </footer>
          </blockquote>
          <div data-up className="mt-8">
            <Button href={GOOGLE} external variant="light">
              Read the reviews
            </Button>
          </div>
        </div>
        <Photo src="/photos/two-dentists-scan.jpg" alt="Two dentists explaining a scan to their patient" position="50% 40%" className="aspect-[4/5]" />
      </div>
    </Reveal>
  );
}
