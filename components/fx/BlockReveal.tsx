"use client";

/* ==================================================================
   BLOCK REVEAL (after Framer "Text Block Reveal")
   ------------------------------------------------------------------
   <BlockReveal color="var(--accent)">Words worth watching.</BlockReveal>

   Wrap a heading's text. When it scrolls into view a solid block of
   colour sweeps across from the left, and as it leaves on the right
   the words are standing behind it. Plays once. Without script or
   with reduced motion the words are simply there.
   ================================================================== */

import { useRef, type ReactNode } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";

export default function BlockReveal({ children, color = "var(--accent)" }: { children: ReactNode; color?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useGsap(ref, (root) => {
    const block = root.querySelector("[data-block]");
    const words = root.querySelector("[data-words]");
    gsap.timeline({ scrollTrigger: { trigger: root, start: "top 82%", once: true } })
      .set(words, { autoAlpha: 0 })
      .fromTo(block, { scaleX: 0, transformOrigin: "0 50%" }, { scaleX: 1, duration: 0.55, ease: "power3.in" })
      .set(words, { autoAlpha: 1 })
      .set(block, { transformOrigin: "100% 50%" })
      .to(block, { scaleX: 0, duration: 0.6, ease: "power3.out" });
  });

  return (
    <span ref={ref} className="relative inline-block">
      <span data-words>{children}</span>
      <span data-block aria-hidden className="absolute inset-0 scale-x-0" style={{ background: color }} />
    </span>
  );
}
