"use client";

/* ==================================================================
   BOOK IN THREE QUESTIONS (mooi-street page)
   ------------------------------------------------------------------
   <StepBooking />  id="contact" (the assistant steps aside over it),
   with an anchor at #book for every "Book" button on the site.

   One question at a time, like a conversation: what's it for (and
   is there anything you'd like explained), when suits you, and who
   you are. Beside the steps, the practice's tooth mark fills with sage
   from the root up as each step is answered: empty, a third, two
   thirds, full. Back and Next move between steps; the last step sends
   the request to WhatsApp, written out. Nothing is stored or sent to a
   server or CRM.
   ================================================================== */

import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import Button from "@/components/buttons/Button";
import { NTOOTH } from "@/components/ui/brand/Logo";
import { SITE } from "@/components/ui/site";
import { nextOpenDays } from "@/lib/hours";
import { openWhatsApp } from "@/lib/wa";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const REASONS = ["A check-up", "Something hurts", "A broken tooth", "Missing teeth", "A clean", "Not sure, assessment please"];
const WHEN = ["Morning", "Afternoon", "Any time"];
const STEPS = ["What it's for", "When suits you", "Who you are"];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function StepBooking() {
  const [step, setStep] = useState(0);
  const [reason, setReason] = useState("");
  const [explain, setExplain] = useState("");
  const [day, setDay] = useState("");
  const [when, setWhen] = useState("Any time");
  const [days, setDays] = useState<string[]>([]);
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);
  useEffect(() => {
    const d = nextOpenDays(6).map((x) => x.label);
    const f = requestAnimationFrame(() => setDays(d));
    return () => cancelAnimationFrame(f);
  }, []);

  const done = sent ? 3 : step;
  const next = () => {
    if (step === 0 && !reason) return setErr("Pick what the visit is for.");
    setErr("");
    setStep((s) => s + 1);
  };
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step < 2) return next();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    if (v("website")) return;
    if (v("name").length < 2) return setErr("Please add your name.");
    if (v("phone").replace(/\D/g, "").length < 9) return setErr("Please add a number we can reach you on.");
    if (!f.get("consent")) return setErr("Please tick the box so we may use your details to reply.");
    setErr("");
    openWhatsApp([`Hi Ngwasheng Dental, I'd like to request an appointment: ${reason.toLowerCase()}.`, explain.trim() && `Please explain: ${explain.trim()}`, `When: ${day || "Any day"}, ${when.toLowerCase()}`, `Name: ${v("name")}`, `Number: ${v("phone")}`]);
    setSent(true);
  };

  const chip = (on: boolean) => `min-h-12 rounded-control px-5 text-[16px] font-medium transition-colors ${on ? "bg-accent text-header-background" : "bg-white/10 hover:bg-white/20"}`;

  return (
    <section id="contact" aria-labelledby="step-h" className="bg-header-background py-section text-white">
      <span id="book" className="block scroll-mt-28" />
      <div className="wrap grid gap-12 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16">
        <div className="flex gap-8 lg:flex-col">
          <svg viewBox="26 9 68 98" className="w-24 shrink-0 lg:w-48" aria-hidden="true">
            <defs>
              <clipPath id="book-tooth">
                <path d={NTOOTH} />
              </clipPath>
            </defs>
            <rect x="0" y="0" width="120" height="120" fill="rgba(255,255,255,.08)" clipPath="url(#book-tooth)" />
            <rect x="0" width="120" height="120" fill="var(--accent)" clipPath="url(#book-tooth)" className="transition-[y] duration-[900ms] ease-[cubic-bezier(.33,1,.68,1)]" style={{ y: `${107 - (done / 3) * 98}px` } as CSSProperties} />
            <path d={NTOOTH} fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
          <div>
            <h2 id="step-h" className="text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              Request a visit in three questions
            </h2>
            <ol className="mt-6 grid gap-2 text-[16px]">
              {STEPS.map((s, i) => (
                <li key={s} className={`flex items-center gap-3 ${i === step && !sent ? "font-semibold text-white" : i < done ? "text-[var(--on-dark)]" : "text-white/55"}`}>
                  <span aria-hidden="true" className={`size-2.5 rounded-full ${i < done ? "bg-accent" : i === step ? "bg-white" : "bg-white/25"}`} />
                  {s}
                  {i < done && <span className="sr-only"> (done)</span>}
                </li>
              ))}
            </ol>
          </div>
        </div>

        {sent ? (
          <div className="rounded-[28px] bg-white/8 p-8 sm:p-12" role="status">
            <p className="text-[clamp(1.6rem,2.8vw,2.3rem)] font-semibold">WhatsApp is opening with your request.</p>
            <p className="mt-4 text-[18px] text-white/85">Tap send, and the practice will reply to confirm a time. If WhatsApp didn&rsquo;t open, call {SITE.phone.display}.</p>
            <button type="button" onClick={() => { setSent(false); setStep(0); }} className="mt-8 min-h-11 font-semibold text-[var(--on-dark)] underline underline-offset-4">
              Start again
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="grid content-start gap-8">
            <div key={step} className="grid gap-6 [animation:ask-in_.45s_var(--motion-ease)]">
              {step === 0 && (
                <>
                  <fieldset>
                    <legend className="text-[clamp(1.4rem,2.4vw,1.9rem)] font-semibold">What is the visit for?</legend>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {REASONS.map((r) => (
                        <button key={r} type="button" aria-pressed={reason === r} onClick={() => setReason(r)} className={chip(reason === r)}>
                          {r}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <label className="grid gap-3 text-[17px] font-medium">
                    Anything you&rsquo;d like explained when you come in? <span className="text-[15px] font-normal text-white/65">Optional. It goes to the practice with your request.</span>
                    <textarea value={explain} onChange={(e) => setExplain(e.target.value)} rows={3} className="rounded-[20px] bg-white px-5 py-4 text-[16px] text-foreground outline-none focus:ring-2 focus:ring-accent" />
                  </label>
                </>
              )}
              {step === 1 && (
                <>
                  <fieldset>
                    <legend className="text-[clamp(1.4rem,2.4vw,1.9rem)] font-semibold">Which day suits you?</legend>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {[...days, "Any day"].map((d) => (
                        <button key={d} type="button" aria-pressed={(day || "Any day") === d} onClick={() => setDay(d === "Any day" ? "" : d)} className={chip((day || "Any day") === d)}>
                          {d}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset>
                    <legend className="text-[17px] font-medium">Time of day</legend>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {WHEN.map((w) => (
                        <button key={w} type="button" aria-pressed={when === w} onClick={() => setWhen(w)} className={chip(when === w)}>
                          {w}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                </>
              )}
              {step === 2 && (
                <>
                  <p className="text-[clamp(1.4rem,2.4vw,1.9rem)] font-semibold">And who should we reply to?</p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-2 text-[16px] font-medium">
                      Your name
                      <input name="name" autoComplete="name" className="min-h-14 rounded-control bg-white px-5 text-[16px] text-foreground outline-none focus:ring-2 focus:ring-accent" />
                    </label>
                    <label className="grid gap-2 text-[16px] font-medium">
                      Contact number
                      <input name="phone" type="tel" inputMode="tel" autoComplete="tel" className="min-h-14 rounded-control bg-white px-5 text-[16px] text-foreground outline-none focus:ring-2 focus:ring-accent" />
                    </label>
                  </div>
                  <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                  <label className="flex min-h-11 cursor-pointer items-start gap-3 text-[15px]">
                    <input type="checkbox" name="consent" className="mt-0.5 size-6 shrink-0 accent-[var(--accent)]" />
                    <span>
                      {SITE.name} may use these details to reply about my appointment, as the{" "}
                      <a href="/privacy" className="underline underline-offset-4">
                        privacy policy
                      </a>{" "}
                      describes.
                    </span>
                  </label>
                </>
              )}
            </div>
            {err && (
              <p role="alert" className="font-semibold text-[#ffcfc4]">
                {err}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-4">
              <Button type="submit" variant="sage" size="lg">
                {step < 2 ? "Next" : "Send on WhatsApp"}
              </Button>
              {step > 0 && (
                <button type="button" onClick={() => { setErr(""); setStep((s) => s - 1); }} className="min-h-12 px-3 font-semibold text-white/80 underline underline-offset-4">
                  Back
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
