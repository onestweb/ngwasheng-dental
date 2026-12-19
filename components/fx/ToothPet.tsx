"use client";

/* ==================================================================
   TOOTH PET (after Framer "Pocket Pet" and "Mochi")
   ------------------------------------------------------------------
   <ToothPet listening={typing} />

   A small tooth with a face that keeps the visitor company on the
   Ask page. Its eyes follow the pointer (or the last tap), it blinks
   now and then, bobs gently, and gives a little hop when poked. While
   someone is typing a question it leans in and its mouth opens into
   an "o", as if listening. Decorative (aria-hidden); reduced motion
   keeps it still.
   ================================================================== */

import { useEffect, useRef, useState } from "react";

export default function ToothPet({ listening = false, className = "" }: { listening?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [blink, setBlink] = useState(false);
  const [hop, setHop] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pupils = el.querySelectorAll<SVGCircleElement>("[data-pupil]");
    const look = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const a = Math.atan2(e.clientY - (r.top + r.height * 0.42), e.clientX - (r.left + r.width / 2));
      const d = Math.min(4.5, Math.hypot(e.clientX - r.left, e.clientY - r.top) / 60);
      pupils.forEach((p) => p.setAttribute("transform", `translate(${Math.cos(a) * d} ${Math.sin(a) * d})`));
    };
    const t = setInterval(() => { setBlink(true); setTimeout(() => setBlink(false), 150); }, 3400);
    window.addEventListener("pointermove", look);
    window.addEventListener("pointerdown", look);
    return () => { window.removeEventListener("pointermove", look); window.removeEventListener("pointerdown", look); clearInterval(t); };
  }, []);

  return (
    <div ref={ref} aria-hidden className={`select-none ${className}`} onPointerDown={() => setHop((h) => h + 1)}>
      <div key={hop} className={hop ? "animate-[pet-hop_.6s_cubic-bezier(.3,1.6,.5,1)]" : ""}>
        <svg viewBox="0 0 120 130" className={`w-full motion-safe:animate-[pet-bob_3.2s_ease-in-out_infinite] transition-transform duration-500 ${listening ? "rotate-[8deg]" : ""}`}>
          <path d="M60 10c-13-7-34-10-44 4-12 17-2 40 4 58 4 13 3 44 15 48 11 4 12-26 25-26s14 30 25 26c12-4 11-35 15-48 6-18 16-41 4-58-10-14-31-11-44-4z" fill="#ffffff" stroke="#1d5c63" strokeWidth="4" strokeLinejoin="round" />
          <ellipse cx="34" cy="62" rx="7" ry="4" fill="#5e9c82" opacity=".45" />
          <ellipse cx="86" cy="62" rx="7" ry="4" fill="#5e9c82" opacity=".45" />
          {[42, 78].map((x) => (
            <g key={x} transform={`translate(${x} 48)`}>
              <ellipse rx="9" ry={blink ? 1 : 10} fill="#12232a" style={{ transition: "ry .08s" }} />
              {!blink && <circle data-pupil r="3.2" cx="0" cy="0" fill="#ffffff" />}
            </g>
          ))}
          {listening ? <ellipse cx="60" cy="72" rx="5" ry="6" fill="#12232a" /> : <path d="M51 69q9 8 18 0" fill="none" stroke="#12232a" strokeWidth="3.5" strokeLinecap="round" />}
        </svg>
      </div>
    </div>
  );
}
