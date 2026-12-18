/* ==================================================================
   LOGO (Ngwasheng Dental)
   ------------------------------------------------------------------
   <Mark className="size-10" />          the tooth-N alone
   <Logo tone="dark" />                  the tooth as the N, then "gwasheng"

   From the brand kit: a complete tooth (crown, neck, two roots) with
   one sage diagonal behind its outline, so you see a tooth first and
   then the N of the name.
   ================================================================== */

export const NTOOTH =
  "M30 28 C30 15 45 11 53 17 C57 20 63 20 67 17 C75 11 90 15 90 28 C90 42 85 52 84 66 C83 84 82 104 74 104 C66 104 66 86 60 86 C54 86 54 104 46 104 C38 104 37 84 36 66 C35 52 30 42 30 28 Z";

export function Mark({ className = "", line = "var(--brand)", diag = "var(--accent)", heavy = false }: { className?: string; line?: string; diag?: string; heavy?: boolean }) {
  return (
    <svg viewBox="22 6 76 104" className={className} aria-hidden="true">
      <path d="M38 32 L80 99" fill="none" stroke={diag} strokeWidth={heavy ? 11 : 6.5} strokeLinecap="round" />
      <path d={NTOOTH} fill="none" stroke={line} strokeWidth={heavy ? 14 : 8} strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const ink = tone === "dark" ? "var(--brand)" : "#ffffff";
  const diag = tone === "dark" ? "var(--accent)" : "#9fcab4";
  return (
    <span className={`f-head inline-flex items-baseline font-bold tracking-[-0.02em] ${className}`} style={{ color: ink }}>
      <span className="sr-only">Ngwasheng Dental</span>
      <Mark heavy className="mr-[0.02em] h-[0.74em] w-auto self-center" line={ink} diag={diag} />
      <span aria-hidden="true">gwasheng</span>
    </span>
  );
}
