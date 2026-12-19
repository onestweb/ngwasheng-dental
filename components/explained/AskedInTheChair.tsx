"use client";

/* ==================================================================
   ASKED IN THE CHAIR (explained and mooi-street pages)
   ------------------------------------------------------------------
   <AskedInTheChair id="..." title="..." items={[{ q, a }]} />

   Questions and answers as the conversation they are: each question in
   a pale bubble on the left (the patient), each answer in a teal bubble
   on the right (the dentist), with a little tooth mark beside the
   answers. Pairs rise in one after another as they scroll in.
   ================================================================== */

import { Mark } from "@/components/ui/brand/Logo";
import Reveal from "@/components/ui/reveal/Reveal";

type Props = { id: string; title: string; items: { q: string; a: string }[] };

export default function AskedInTheChair({ id, title, items }: Props) {
  return (
    <Reveal id={id} labelledBy={`${id}-h`} className="py-section">
      <div className="wrap max-w-4xl">
        <h2 id={`${id}-h`} className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          {title}
        </h2>
        <dl className="mt-12 grid gap-8">
          {items.map((x) => (
            <div key={x.q} data-up className="grid gap-3">
              <dt className="max-w-[85%] justify-self-start rounded-[22px] rounded-bl-[6px] bg-surface px-6 py-4 text-[clamp(1.1rem,1.6vw,1.3rem)] font-semibold">{x.q}</dt>
              <dd className="flex max-w-[88%] items-end gap-3 justify-self-end">
                <span className="rounded-[22px] rounded-br-[6px] bg-brand px-6 py-4 text-[17px] text-white">{x.a}</span>
                <Mark className="size-9 shrink-0" />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  );
}
