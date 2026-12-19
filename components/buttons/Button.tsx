/* ==================================================================
   BUTTON (the one button for the whole site)
   ------------------------------------------------------------------
   <Button href="/mooi-street">Book a check-up</Button>
   <Button variant="light" href={whatsappHref()} external>WhatsApp us</Button>
   <Button type="submit" variant="sage">Send</Button>

   Props: href (makes it a link), external (new tab), variant
   ("solid" | "sage" | "light" | "ghost"), size ("md" | "lg"),
   onClick, type, className, arrow, children.

   Look, from the tooth-N: a soft rectangle in sentence case with a
   separate square arrow box at its end; on hover the arrow slides out
   to the right and a new one slides in, like turning to the next page
   of an explanation.
   ================================================================== */

import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  external?: boolean;
  variant?: "solid" | "sage" | "light" | "ghost";
  size?: "md" | "lg";
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
  arrow?: boolean;
};

const V = {
  solid: "bg-brand text-white hover:bg-brand-hover",
  sage: "bg-[#3f7a60] text-white hover:bg-[#356a53]",
  light: "bg-white text-foreground hover:bg-surface",
  ghost: "bg-transparent text-foreground ring-2 ring-inset ring-foreground/15 hover:ring-foreground/40",
};
const BOX = {
  solid: "bg-white/15",
  sage: "bg-white/20",
  light: "bg-brand text-white",
  ghost: "bg-foreground text-white",
};

export function buttonClasses(variant: Props["variant"] = "solid", size: Props["size"] = "md") {
  return `group inline-flex items-center gap-4 rounded-control font-semibold transition-colors duration-300 ease-site ${
    size === "lg" ? "min-h-14 pl-6 pr-2 text-[17px]" : "min-h-12 pl-5 pr-1.5 text-[15px]"
  } ${V[variant]}`;
}

const ARROW = (
  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function Button({ children, href, external, variant = "solid", size = "md", type = "button", onClick, className = "", arrow = true }: Props) {
  const inner = (
    <>
      <span className="py-2">{children}</span>
      {arrow ? (
        <span aria-hidden="true" className={`relative grid place-items-center overflow-hidden rounded-[10px] ${size === "lg" ? "size-10" : "size-9"} ${BOX[variant]}`}>
          <span className="transition-transform duration-500 ease-site group-hover:translate-x-[180%]">{ARROW}</span>
          <span className="absolute -translate-x-[180%] transition-transform duration-500 ease-site group-hover:translate-x-0">{ARROW}</span>
        </span>
      ) : (
        <span className="w-3" />
      )}
    </>
  );
  const cls = `${buttonClasses(variant, size)} ${className}`;
  if (href) {
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    ) : (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
