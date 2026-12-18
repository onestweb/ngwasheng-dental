/* ==================================================================
   FINAL APPOINTMENT CTA (ends every page)
   ------------------------------------------------------------------
   <BookingBand />
   <BookingBand title="..." text="..." photo={...} />

   A split block: the invitation on a teal panel on the left with the
   phone number set large, and a photo filling the right. Buttons for
   calling, WhatsApp and the contact page.
   ================================================================== */

import Button from "@/components/buttons/Button";
import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import { SplitWords } from "@/components/ui/motion/motion";
import { SITE, whatsappHref } from "@/components/ui/site";

type Props = { title?: string; text?: string; photo?: { src: string; alt: string; pos?: string } };

export default function BookingBand({
  title = "Have a question about your teeth?",
  text = "Ask it in the chair. Book a check-up and we'll explain everything we find.",
  photo = { src: "/photos/dentist-loupes.jpg", alt: "A dentist at work with magnifying loupes", pos: "45% 40%" },
}: Props) {
  return (
    <Reveal id="book-now" labelledBy="book-now-h" className="py-[clamp(4rem,8vw,6rem)]">
      <div className="wrap grid overflow-hidden rounded-card lg:grid-cols-2">
        <div className="bg-brand p-8 text-white sm:p-14">
          <h2 id="book-now-h" className="text-[clamp(2.4rem,4.8vw,4.2rem)]">
            <SplitWords>{title}</SplitWords>
          </h2>
          <p data-up className="mt-5 max-w-md text-[18px] text-white/85">
            {text}
          </p>
          <a data-up href={`tel:${SITE.phone.tel}`} className="f-head mt-10 block text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-none hover:text-[#9fcab4]">
            {SITE.phone.display}
          </a>
          <div data-up className="mt-8 flex flex-wrap gap-3">
            <Button href={whatsappHref("Hi Ngwasheng Dental, I'd like to book an appointment.")} external variant="sage" size="lg">
              WhatsApp us
            </Button>
            <Button href="/contact" variant="light" size="lg">
              Contact page
            </Button>
          </div>
        </div>
        <Photo src={photo.src} alt={photo.alt} position={photo.pos} rounded={false} className="min-h-[22rem]" sizes="(min-width:1024px) 50vw, 100vw" />
      </div>
    </Reveal>
  );
}
