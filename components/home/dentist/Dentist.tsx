/* ==================================================================
   05 MEET THE DENTIST
   ------------------------------------------------------------------
   <Dentist />  id="dentist"

   A split: on the left a tall photo of the treatment room; on the
   right the dentist's name set large, the qualification, a short
   biography, the areas of practice and one line patients use to
   describe the visit.

   TO CONFIRM: full name, qualifications, years in practice, areas of
   practice and a real portrait. The photo shows the room, not a
   person, so no stranger is ever presented as the dentist.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import { SplitWords } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const ROOM = { src: "/photos/surgery-room-team.jpg", alt: "The treatment room with its chair, light and instruments", pos: "40% 50%" };
const BIO = [
  "Dr Ngwasheng runs a general practice at 11 Mooi Street, looking after patients of every age in Welkom Central.", // CONFIRM
  "Patients come back for the same reason they mention in their reviews: every step is explained, and there is always time for questions.",
];
const FOCUS = ["General dentistry", "Extractions and fillings", "Dentures", "Children's check-ups"]; // CONFIRM

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Dentist() {
  return (
    <Reveal id="dentist" labelledBy="dentist-h" className="bg-surface py-[clamp(5rem,12vw,10rem)]">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Photo {...ROOM} position={ROOM.pos} className="aspect-[4/5]" />
        <div>
          <h2 id="dentist-h" className="text-[clamp(2.8rem,6vw,5.4rem)]">
            <SplitWords>{SITE.dentist.name}</SplitWords>
          </h2>
          <p data-up className="mt-3 text-[18px] font-semibold text-accent">
            {SITE.dentist.title}
          </p>
          {BIO.map((b) => (
            <p data-up key={b.slice(0, 16)} className="mt-5 max-w-xl text-[18px]">
              {b}
            </p>
          ))}
          <ul data-up className="mt-8 grid max-w-xl gap-2 sm:grid-cols-2">
            {FOCUS.map((f) => (
              <li key={f} className="rounded-[14px] bg-white px-5 py-4 text-[16px] font-medium">
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}
