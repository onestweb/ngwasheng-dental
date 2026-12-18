/* ==================================================================
   404 (Ngwasheng Dental)
   ------------------------------------------------------------------
   Rendered by app/not-found.tsx.

   The teal stage: a large tooth-N and a plain explanation (this
   practice explains everything, including a missing page), two
   buttons and the main links as large rows.
   ================================================================== */

import Link from "next/link";
import Button from "@/components/buttons/Button";
import { Mark } from "@/components/ui/brand/Logo";
import { NAV_LINKS } from "@/components/ui/site";

export default function NotFound() {
  return (
    <section id="hero" aria-labelledby="nf-h" className="bg-header-background text-white">
      <div className="wrap grid min-h-[90svh] items-center gap-12 pb-16 pt-40 md:grid-cols-[1.3fr_0.7fr]">
        <div>
          <h1 id="nf-h" className="text-[clamp(2.6rem,6.4vw,5.6rem)]">
            Let us explain: this page doesn&rsquo;t exist.
          </h1>
          <p className="mt-5 max-w-lg text-[18px] text-white/80">The link may be old, or the page has moved. Here&rsquo;s where you can go instead.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/" variant="sage">
              Back home
            </Button>
            <Button href="/contact" variant="light">
              Contact the practice
            </Button>
          </div>
          <ul className="mt-12 grid gap-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href.startsWith("#") ? `/${l.href}` : l.href} className="f-head flex justify-between rounded-[14px] bg-white/8 px-5 py-4 text-[22px] font-semibold hover:bg-white/15">
                  {l.label}
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Mark className="mx-auto h-72 w-auto md:h-[28rem]" line="#ffffff" diag="#9fcab4" heavy />
      </div>
    </section>
  );
}
