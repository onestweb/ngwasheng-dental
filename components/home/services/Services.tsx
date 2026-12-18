/* ==================================================================
   04 CARE AND SERVICES
   ------------------------------------------------------------------
   <Services />  id="services"

   A grid of photo cards, one per treatment: the photo fills the card,
   and a white panel at its foot slides up on hover to show the plain
   explanation and how long it takes. Each links to that treatment on
   the treatments page. On phones the panel is always open.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Link from "next/link";
import Button from "@/components/buttons/Button";
import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import SectionHeading from "@/components/ui/sectionheading/SectionHeading";
import { TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "The care we offer, in plain words";
const TEXT = "General dentistry for every age. Tap a treatment to see what it involves.";
const SHOW: Record<string, { src: string; alt: string; pos?: string }> = {
  "check-up": { src: "/photos/face-shield-exam-sm.jpg", alt: "A dentist examining a patient", pos: "50% 30%" },
  fillings: { src: "/photos/dentist-loupes-sm.jpg", alt: "A dentist filling a tooth with magnifying loupes", pos: "45% 40%" },
  extractions: { src: "/photos/patient-chair-view-sm.jpg", alt: "A patient in the chair", pos: "60% 50%" },
  "root-canal": { src: "/photos/microscope-treatment-sm.jpg", alt: "Treatment under a dental microscope", pos: "50% 30%" },
  dentures: { src: "/photos/hygienist-explaining-sm.jpg", alt: "An older patient during her appointment", pos: "60% 40%" },
  children: { src: "/photos/smile-photo-sm.jpg", alt: "A smiling patient having photos taken of her teeth", pos: "50% 35%" },
};

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Services() {
  const items = TREATMENTS.filter((t) => SHOW[t.id]);
  return (
    <Reveal id="services" labelledBy="services-h" className="py-[clamp(5rem,12vw,10rem)]">
      <div className="wrap">
        <SectionHeading id="services-h" title={TITLE} mark="plain words" text={TEXT} align="split" />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((t) => (
            <li key={t.id}>
              <Link href={`/treatments#${t.id}`} className="group relative block aspect-[4/5] overflow-hidden rounded-card">
                <Photo src={SHOW[t.id].src} alt={SHOW[t.id].alt} position={SHOW[t.id].pos} className="absolute inset-0 !rounded-none transition-transform duration-[1.2s] ease-site group-hover:scale-105" sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw" />
                <span className="absolute inset-x-3 bottom-3 rounded-[14px] bg-white p-5 transition-transform duration-700 ease-site lg:translate-y-[calc(100%-4.6rem)] lg:group-hover:translate-y-0 lg:group-focus-visible:translate-y-0">
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="f-head text-[22px] font-semibold leading-tight">{t.name.replace(" and consultations", "")}</span>
                    <span className="shrink-0 text-[14px] text-accent">{t.time}</span>
                  </span>
                  <span className="mt-3 block text-[15px] text-muted">{t.short}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <Button href="/treatments" variant="ghost">
            All treatments
          </Button>
        </div>
      </div>
    </Reveal>
  );
}
