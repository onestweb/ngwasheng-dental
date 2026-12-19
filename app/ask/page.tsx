/* Ask anything: one question box that finds the answers already
   written and sends anything else to the dentist on WhatsApp.
   Sections live in components/ask/ and explained/. */

import type { Metadata } from "next";
import AskBox from "@/components/ask/AskBox";
import AskedInTheChair from "@/components/explained/AskedInTheChair";
import BookingBand from "@/components/home/booking/BookingBand";
import ToothHero from "@/components/inner/ToothHero";
import { HOME_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Ask anything",
  description: "Ask Ngwasheng Dental anything about a visit, a treatment or the cost, and get a plain answer. 11 Mooi Street, Welkom.",
};

export default function AskPage() {
  return (
    <>
      <ToothHero
        title="There are no silly questions"
        text="Patients say the practice gives a chance for questions. Here's one more: type yours, in your own words."
        photo={{ src: "/photos/model-laugh-sm.jpg", alt: "A dentist laughing with a patient while showing her a model of teeth" }}
      />
      <AskBox />
      <AskedInTheChair id="common-questions" title="Asked most often" items={HOME_FAQ} />
      <BookingBand />
    </>
  );
}
