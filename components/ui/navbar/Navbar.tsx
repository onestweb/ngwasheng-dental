"use client";

/* ==================================================================
   NAVBAR (Ngwasheng Dental)
   ------------------------------------------------------------------
   Rendered once in app/layout.tsx.

   Two tiers: a slim strip with the phone number and today's "open
   now" line (the number is missing from Google, so it is on every
   screen), then the bar itself: the tooth-N wordmark, plain links in
   the body font with a sage dot under the current one, and "Request
   a visit". See-through over the teal hero, solid white once you
   scroll; the strip folds away as the bar compacts.

   Phone: a full-screen teal overlay; the links come in line by line
   from behind a mask, with the phone number and address at the foot.

   Sections in this file:
     1. CONTENT
     2. NAVBAR
     3. OVERLAY (phone menu)
   ================================================================== */

import Link from "next/link";
import Button from "@/components/buttons/Button";
import { Logo } from "@/components/ui/brand/Logo";
import { useOpenState } from "@/components/ui/openstatus/useOpenState";
import { NAV_LINKS, SITE } from "@/components/ui/site";
import { useNavbar } from "./useNavbar";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const CTA = { label: "Request a visit", href: "/contact#book" };

/* ==================================================================
   2. NAVBAR
   ================================================================== */
export default function Navbar() {
  const nav = useNavbar({ transparentOverHero: false, compactAt: 40, hideOnScroll: true });
  const open = useOpenState();
  const clear = nav.overHero && !nav.menuOpen;

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-site ${nav.hidden ? "-translate-y-full" : ""}`}>
        <div className={`overflow-hidden transition-[max-height,opacity] duration-500 ease-site ${nav.compact || nav.menuOpen ? "max-h-0 opacity-0" : "max-h-10 opacity-100"} ${clear ? "bg-black/15 text-white" : "bg-brand text-white"}`}>
          <div className="wrap flex h-10 items-center justify-between text-[14px]">
            <a href={`tel:${SITE.phone.tel}`} className="inline-flex h-10 items-center font-semibold">
              Call {SITE.phone.display}
            </a>
            <span className="hidden items-center gap-2 text-white/85 sm:flex">
              {open && (
                <>
                  <span className={`size-2 rounded-full ${open.open ? "bg-[#9fcab4]" : "bg-white/50"}`} aria-hidden="true" />
                  {open.line}
                </>
              )}
              <span className="mx-2 text-white/40" aria-hidden="true">
                ·
              </span>
              {SITE.addressLine}
            </span>
          </div>
        </div>
        <div className={`transition-colors duration-500 ease-site ${clear ? "bg-transparent text-white" : "bg-white text-foreground"} ${nav.menuOpen ? "!bg-transparent !text-white" : ""}`}>
          <nav aria-label="Main" className="wrap flex h-20 items-center justify-between gap-6">
            <Link href="/" onClick={(e) => nav.go(e, "/")} className="relative z-10 inline-flex min-h-12 items-center text-[30px] leading-none" aria-label="Ngwasheng Dental, home">
              <Logo tone={clear || nav.menuOpen ? "light" : "dark"} />
            </Link>
            <ul className="hidden items-center gap-8 lg:flex">
              {NAV_LINKS.filter((l) => l.href !== "/").map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={(e) => nav.go(e, l.href)} aria-current={nav.current(l.href)} className="relative py-3 text-[16px] font-medium">
                    {l.label}
                    <span aria-hidden="true" className={`absolute -bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-accent transition-transform duration-300 ${nav.isActive(l.href) ? "scale-100 opacity-100" : "scale-50 opacity-0"}`} />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="relative z-10 flex items-center gap-3">
              <div className="hidden sm:block">
                <Button href={CTA.href} variant={clear ? "light" : "solid"}>
                  {CTA.label}
                </Button>
              </div>
              <button
                type="button"
                onClick={nav.toggleMenu}
                aria-expanded={nav.menuOpen}
                aria-controls="overlay"
                className={`min-h-12 rounded-control px-4 text-[15px] font-semibold lg:hidden ${clear || nav.menuOpen ? "bg-white/15" : "bg-surface"}`}
              >
                {nav.menuOpen ? "Close" : "Menu"}
              </button>
            </div>
          </nav>
        </div>
      </header>
      <Overlay open={nav.menuOpen} go={nav.go} current={nav.current} />
    </>
  );
}

/* ==================================================================
   3. OVERLAY (phone menu)
   ================================================================== */
function Overlay({ open, go, current }: { open: boolean; go: ReturnType<typeof useNavbar>["go"]; current: ReturnType<typeof useNavbar>["current"] }) {
  return (
    <div
      id="overlay"
      role="dialog"
      aria-label="Menu"
      aria-hidden={!open}
      className={`fixed inset-0 z-40 flex flex-col bg-header-background px-(--gutter) pb-8 pt-28 text-white transition-[opacity,visibility] duration-500 lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0 delay-200"}`}
    >
      <ul className="grid gap-1">
        {NAV_LINKS.map((l, i) => (
          <li key={l.href} className="overflow-hidden">
            <Link
              href={l.href}
              onClick={(e) => go(e, l.href)}
              aria-current={current(l.href)}
              tabIndex={open ? 0 : -1}
              style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
              className={`f-head block py-2 text-[clamp(2.4rem,11vw,3.4rem)] font-semibold leading-tight tracking-[-0.02em] transition-transform duration-700 ease-site aria-[current]:text-[#9fcab4] ${open ? "translate-y-0" : "translate-y-full"}`}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-auto grid gap-4">
        <a href={`tel:${SITE.phone.tel}`} tabIndex={open ? 0 : -1} className="f-head text-[30px] font-semibold">
          {SITE.phone.display}
        </a>
        <p className="text-white/70">{SITE.addressLine}</p>
        <Button href={CTA.href} variant="sage" size="lg" className="justify-between">
          {CTA.label}
        </Button>
      </div>
    </div>
  );
}
