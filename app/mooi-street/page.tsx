/* Mooi Street: book in three questions, the street sign, hours and
   map, and the booking questions. Sections live in components/mooi/. */

import type { Metadata } from "next";
import AskedInTheChair from "@/components/explained/AskedInTheChair";
import ToothHero from "@/components/inner/ToothHero";
import StepBooking from "@/components/mooi/StepBooking";
import StreetSign from "@/components/mooi/StreetSign";
import Button from "@/components/buttons/Button";
import { SITE } from "@/components/ui/site";
import { CONTACT_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Book at 11 Mooi Street",
  description: `Book at ${SITE.name}, ${SITE.addressLine}, ${SITE.town}. Three quick questions, then WhatsApp, or call ${SITE.phone.display}.`,
};

export default function MooiStreetPage() {
  return (
    <>
      <ToothHero
        title="See you on Mooi Street"
        text="Three quick questions to book, and a place to say what you'd like explained when you come in."
        photo={{ src: "/photos/model-talk-sm.jpg", alt: "A dentist talking a patient through a model of her teeth" }}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="#book" variant="sage">Book in three questions</Button>
          <Button href={`tel:${SITE.phone.tel}`} variant="light" arrow={false}>Call {SITE.phone.display}</Button>
        </div>
      </ToothHero>
      <StepBooking />
      <StreetSign />
      <AskedInTheChair id="booking-questions" title="About booking" items={CONTACT_FAQ} />
    </>
  );
}
