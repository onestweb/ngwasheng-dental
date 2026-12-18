/* ==================================================================
   03 WHY CHOOSE US
   ------------------------------------------------------------------
   <Why />  id="why"

   One wide photo of a patient being talked through her treatment,
   with the heading set in white over its top, and four honest reasons
   on white cards that overlap its lower edge. On phones the cards
   stack under the photo. No icons.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import SectionHeading from "@/components/ui/sectionheading/SectionHeading";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Nothing done without a word";
const REASONS = [
  { title: "Everything explained", text: "What we found, what it means and what we'd do, in plain words. Patients say it in their reviews." },
  { title: "Time for your questions", text: "Appointments leave room to ask. No question is too small, and none gets rushed." },
  { title: "The cost before the work", text: "You hear the price of each option before you decide, with medical aid checked." },
  { title: "Care that keeps going", text: "Regular check-ups and clear home care, so small problems stay small." },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Why() {
  return (
    <Reveal id="why" labelledBy="why-h" className="bg-surface pb-[clamp(5rem,12vw,10rem)] pt-[clamp(3rem,6vw,5rem)]">
      <div className="wrap">
        <div className="relative isolate overflow-hidden rounded-media">
          <Photo src="/photos/hygienist-explaining.jpg" alt="A patient listening as her treatment is explained to her" position="40% 35%" className="aspect-[4/5] sm:aspect-[16/8]" sizes="100vw" />
                <div aria-hidden="true" /* taste-skill-ignore: neutral scrim under text on a photo */ className="absolute inset-x-0 top-0 h-2/3 bg-[linear-gradient(to_bottom,rgba(0,0,0,.6),rgba(0,0,0,0))]" />
          <div className="absolute inset-x-0 top-0 p-7 sm:p-12">
            <SectionHeading id="why-h" title={TITLE} mark="word" tone="light" />
          </div>
        </div>
        <ul className="relative mt-4 grid gap-4 sm:grid-cols-2 lg:-mt-28 lg:grid-cols-4 lg:px-8">
          {REASONS.map((r) => (
            <li data-up key={r.title} className="rounded-card bg-white p-7">
              <h3 className="text-[22px]">{r.title}</h3>
              <p className="mt-3 text-[16px]">{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
