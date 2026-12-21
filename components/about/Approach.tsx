/* ==================================================================
   HOW WE EXPLAIN IT (About Us page)
   ------------------------------------------------------------------
   <Approach />  id="approach"

   A conversation, set as one: the things patients wonder on the left
   in pale rectangles, the practice's answers on the right in teal.
   Each line rises in as it is reached.
   ================================================================== */

import Reveal from "@/components/ui/reveal/Reveal";

const TITLE = "A visit is a conversation";
const TEXT = "Ngwasheng Dental is a general dental practice at 11 Mooi Street, Welkom Central. These are the questions we would like you to ask.";
const TALK = [
  { q: "What did you find?", a: "Ask to hear it in plain words, and to see it on the X-ray or in the mirror." },
  { q: "What are my options?", a: "There is often more than one. Ask what each involves, including doing nothing for now." },
  { q: "What will it cost?", a: "Ask before you decide, and check with reception what your medical aid may cover." },
  { q: "What happens next?", a: "Leave knowing the next step, what can wait and what to do at home." },
];

export default function Approach() {
  return (
    <Reveal id="approach" labelledBy="approach-h" className="py-section">
      <div className="wrap grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="approach-h" data-up className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            {TITLE}
          </h2>
          <p data-up className="mt-5 max-w-md text-[18px] leading-[1.6] text-muted">{TEXT}</p>
        </div>
        <dl className="grid gap-8">
          {TALK.map((t) => (
            <div data-up key={t.q} className="grid gap-3">
              <dt className="justify-self-start rounded-[22px] rounded-bl-[4px] bg-surface px-6 py-4 text-[clamp(1.2rem,1.9vw,1.6rem)] font-semibold tracking-[-0.01em]">{t.q}</dt>
              <dd className="max-w-lg justify-self-end rounded-[22px] rounded-br-[4px] bg-header-background px-6 py-5 text-[18px] leading-[1.55] text-white">{t.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  );
}
