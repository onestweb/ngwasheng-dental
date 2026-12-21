/* Home page: the sections in order (components/home/<name>/), then the
   request form (#book), the street sign with hours and map (#find-us)
   and the question box (#ask). Navbar, footer, assistant and smooth
   scrolling come from app/layout.tsx. */

import AskBox from "@/components/ask/AskBox";
import AskFirst from "@/components/home/askfirst/AskFirst";
import BookingBand from "@/components/home/booking/BookingBand";
import FirstVisit from "@/components/home/firstvisit/FirstVisit";
import Hero from "@/components/home/hero/Hero";
import Practice from "@/components/home/practice/Practice";
import Services from "@/components/home/services/Services";
import Why from "@/components/home/why/Why";
import StepBooking from "@/components/mooi/StepBooking";
import StreetSign from "@/components/mooi/StreetSign";
import BeforeAfter from "@/components/samples/BeforeAfter";
import Reviews from "@/components/samples/Reviews";

export default function Home() {
  return (
    <>
      <Hero />
      <AskFirst />
      <Practice />
      <Services />
      <BeforeAfter />
      <Why />
      <FirstVisit />
      <Reviews />
      <StepBooking />
      <StreetSign />
      <AskBox />
      <BookingBand />
    </>
  );
}
