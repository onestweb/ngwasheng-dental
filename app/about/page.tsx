/* About Us: how the practice explains things, and the dentist. */

import type { Metadata } from "next";
import Approach from "@/components/about/Approach";
import BookingBand from "@/components/home/booking/BookingBand";
import Dentist from "@/components/home/dentist/Dentist";
import ToothHero from "@/components/inner/ToothHero";
import Team from "@/components/samples/Team";

export const metadata: Metadata = {
  title: "About Us",
  description: "Ngwasheng Dental, a general dental practice at 11 Mooi Street, Welkom Central. How a visit works, who you will see and what to ask.",
};

export default function AboutPage() {
  return (
    <>
      <ToothHero
        title="There are no silly questions"
        text="How a visit works at 11 Mooi Street, who you will see, and the questions worth asking."
        photo={{ src: "/photos/model-laugh-sm.jpg", alt: "A dentist laughing with a patient while showing a model of teeth" }}
      />
      <Approach />
      <Dentist />
      <Team />
      <BookingBand />
    </>
  );
}
