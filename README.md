# Ngwasheng Dental (demo site)

Concept website for Ngwasheng Dental, 11 Mooi Street, Welkom Central.
Built by onestweb for a pitch: every unconfirmed detail uses a sensible demo value and is
marked `CONFIRM` in the code.

Next.js 16 (App Router, static export) + Tailwind 4 + GSAP + Lenis.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

**Deploy:** import the repo into Vercel (framework: Next.js, no settings needed). It is a
static export, so `out/` can also be zipped into `public_html` like the other onestweb sites.

No backend, no CRM: the enquiry form and the assistant hand off to WhatsApp.

## Pages

- `/` Home: hero (full-bleed photo under a teal wash, after the Grace Dental reference), the practice, why patients choose
  us, care and services, meet the dentist, first visit (pinned sideways scroll), patient
  reviews (real Google rating and review), FAQ, location, booking band.
- `/treatments`: general, preventive, restorative, cosmetic, additional, how treatment works,
  treatment FAQ, booking band.
- `/contact`: request form (#book), direct contact, find us, hours, new patients, FAQ, band.
- `/privacy`: POPIA notice for the form and assistant.

## Design direction

- Idea: patients' one consistent praise is "explains everything and gives a chance for
  questions". The site explains, from the hero on. The phone number is everywhere, because
  Google doesn't list it.
- Brand source: logo tooth outline #1D5C63 → `--brand`; sage diagonal #5E9C82 → `--accent`;
  deep teal #12363A (dark sections), teal-mist #E8F1F0 (`--surface`).
- Type: Albert Sans 600 headings (the steady letters beside the tooth-N), Public Sans body.
- Shape: soft rectangles (14px controls, 20px cards, 16px media), never pills.
- Buttons: soft rectangle with a separate square arrow box; the arrow slides through on hover.
- Headings: one chosen word in sage, words wipe in from the left like writing on a board.
- Navbar: slim strip with the phone number and "open now", then a clean bar with a sage dot
  under the current link; hides on scroll down. Phone: full-screen teal overlay, links rise
  line by line.
- Hero: after the "Grace Dental" reference from the inspos folder. Full-bleed photo of a
  patient being talked through her care under a deep teal wash, headline bottom left with
  the second line in sage, request button + phone pill, a floating card with the real Google
  rating and review, and a row of four plain facts. Slow zoom-in and scroll drift (GSAP).
- Sections: image-led, no icons. Practice: statement + staggered photo trio. Why: wide photo
  with reason cards overlapping it. Services: photo cards with sliding explanation panels.
  First visit: pinned sideways strip of photo cards. Photos open left to right like a page.
- Footer: teal-mist, the wordmark across the full width.
- 404: "Let us explain: this page doesn't exist."
- Assistant: "Ask us anything" launcher (instant answers from the site's facts + WhatsApp).

## Demo content to confirm (search `CONFIRM`)

- Phone number (from AfricanAdvice), WhatsApp number, email, opening hours
- Dentist's full name, qualification, focus areas and a real portrait
- Treatment list (lib/content.ts), payment methods and medical aids
- Google rating, review count and the review quote
- Photos: Pexels (free licence) stand-ins until the practice sends its own
- Final domain (site.ts `url`) and `verified` (turns on indexing)
