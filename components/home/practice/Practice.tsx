/* ==================================================================
   02 THE PRACTICE
   ------------------------------------------------------------------
   <Practice />  after the hero, id="practice" (nav: About the practice)

   Editorial: one large statement about the practice set across the
   page, then three photos in a staggered row (the middle one taller),
   then two short columns on the approach and the community it
   serves, with a link to the treatments page.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Button from "@/components/buttons/Button";
import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import { SplitWords } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "We talk you through it";
const STATEMENT = "A Welkom Central practice where you never leave the chair wondering what was done, or why.";
const COLUMNS = [
  { title: "Our approach", text: "Every visit starts with a conversation and ends with a plan you understand. The dentist shows you what was found, explains each option and its cost, and answers every question before any treatment starts." },
  { title: "Who we see", text: "Families, pensioners, students and people working in town, from 11 Mooi Street in Welkom Central. Check-ups, fillings, extractions, root canals, dentures and care for children." },
];
const PHOTOS = [
  { src: "/photos/hygienist-explaining.jpg", alt: "A dental assistant explaining a treatment to an older patient", pos: "40% 40%", cls: "aspect-[3/4] lg:mt-24" },
  { src: "/photos/two-dentists-scan.jpg", alt: "Two dentists looking closely at a patient's teeth", pos: "50% 40%", cls: "aspect-[3/4] lg:aspect-[3/5]" },
  { src: "/photos/patient-chair-view.jpg", alt: "A patient in the dental chair, seen from beside the dentist", pos: "60% 50%", cls: "aspect-[3/4] lg:mt-40" },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Practice() {
  return (
    <Reveal id="practice" labelledBy="practice-h" className="py-[clamp(5rem,12vw,10rem)]">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-end lg:gap-16">
          <h2 id="practice-h" className="text-[clamp(2.3rem,4.8vw,4.2rem)]">
            <SplitWords>{TITLE}</SplitWords>
          </h2>
          <p data-up className="max-w-xl text-[clamp(1.35rem,2.2vw,2.1rem)] leading-[1.25]">
            {STATEMENT}
          </p>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {PHOTOS.map((p, i) => (
            <Photo key={p.src} src={p.src} alt={p.alt} position={p.pos} className={`${p.cls} ${i === 2 ? "col-span-2 aspect-[16/10] lg:col-span-1 lg:aspect-[3/4]" : ""}`} sizes="(min-width:1024px) 30vw, 50vw" />
          ))}
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:w-2/3">
          {COLUMNS.map((c) => (
            <div data-up key={c.title}>
              <h3 className="text-[24px]">{c.title}</h3>
              <p className="mt-3 text-[18px]">{c.text}</p>
            </div>
          ))}
        </div>
        <div data-up className="mt-10">
          <Button href="/treatments">See every treatment explained</Button>
        </div>
      </div>
    </Reveal>
  );
}
