/* Treatments, explained: pick a treatment and ask the four questions
   everyone asks, the words you'll hear in the chair, and the treatment
   questions. Sections live in components/explained/ and inner/. */

import type { Metadata } from "next";
import AskedInTheChair from "@/components/explained/AskedInTheChair";
import Explainer from "@/components/explained/Explainer";
import Jargon from "@/components/explained/Jargon";
import BookingBand from "@/components/home/booking/BookingBand";
import ToothHero from "@/components/inner/ToothHero";
import Button from "@/components/buttons/Button";
import { TREATMENT_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Treatments, explained",
  description: "Check-ups, cleaning, fillings, crowns, root canals, extractions, dentures, whitening and children's dentistry at Ngwasheng Dental, Welkom, explained in plain words.",
};

export default function ExplainedPage() {
  return (
    <>
      <ToothHero
        title="Every treatment, in plain words"
        text="What it is, whether you'll feel it, how long it takes and what happens afterwards. The same answers you get in the chair."
        photo={{ src: "/photos/model-crown-sm.jpg", alt: "A dentist showing a patient a model tooth" }}
      >
        <Button href="#explainer" variant="sage">Start with a treatment</Button>
      </ToothHero>
      <Explainer />
      <Jargon />
      <AskedInTheChair id="treatment-questions" title="Asked in the chair" items={TREATMENT_FAQ} />
      <BookingBand />
    </>
  );
}
