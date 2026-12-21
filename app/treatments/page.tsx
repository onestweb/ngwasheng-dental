/* Treatments: pick a treatment and ask its four questions, the words
   you will hear in the chair, and the treatment questions. */

import type { Metadata } from "next";
import AskedInTheChair from "@/components/explained/AskedInTheChair";
import Explainer from "@/components/explained/Explainer";
import Jargon from "@/components/explained/Jargon";
import BookingBand from "@/components/home/booking/BookingBand";
import ToothHero from "@/components/inner/ToothHero";
import { TREATMENT_FAQ } from "@/lib/content";
import BeforeAfter from "@/components/samples/BeforeAfter";

export const metadata: Metadata = {
  title: "Treatments",
  description: "Dental treatments in plain words from Ngwasheng Dental, Welkom: what each one is, why it may be recommended, what happens and what to ask.",
};

export default function TreatmentsPage() {
  return (
    <>
      <ToothHero
        title="Treatments, in plain words"
        text="What it is, why it might be recommended, what generally happens and what to ask at your consultation."
        photo={{ src: "/photos/model-crown-sm.jpg", alt: "A dentist working with magnifying loupes" }}
      />
      <Explainer />
      <BeforeAfter start={2} />
      <Jargon />
      <AskedInTheChair id="treatment-questions" title="Good questions to ask" items={TREATMENT_FAQ} />
      <BookingBand />
    </>
  );
}
