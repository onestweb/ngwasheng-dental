/* ==================================================================
   SITE (shared content for the whole site)
   ------------------------------------------------------------------
   The one place for the practice's name, contact details, hours and
   links. The navbar, footer, assistant, WhatsApp hand-off, contact
   page and metadata all read from here.

   TO CONFIRM before launch (search the code for CONFIRM):
     - WhatsApp number (onestweb's own number is used for the demo)
     - opening hours (typical practice hours are used for the demo)
     - email address, dentist's full name and qualifications
     - which treatments the practice offers (lib/content.ts)

   Sections in this file:
     1. BUSINESS
     2. LINKS
   ================================================================== */

/* ==================================================================
   1. BUSINESS
   ================================================================== */

export const SITE = {
  name: "Ngwasheng Dental",
  short: "Ngwasheng",
  tagline: "Dental care, explained in plain words.",
  description: "Ngwasheng Dental, 11 Mooi Street, Welkom. Ask questions, understand what was found and go through your options in plain words. Call 057 352 1686.",
  url: "https://ngwasheng.onestweb.co.za", // CONFIRM the final domain
  verified: false, // demo: keeps search engines out until the practice approves

  street: "11 Mooi Street",
  streetLine2: "Welkom Central",
  town: "Welkom",
  province: "Free State",
  postal: "9459", // CONFIRM
  addressLine: "11 Mooi Street, Welkom Central",
  maps: "https://www.google.com/maps/search/?api=1&query=11+Mooi+Street,+Welkom",
  mapEmbed: "https://www.google.com/maps?q=11+Mooi+Street,+Welkom&output=embed",
  landmark: "On Mooi Street in Welkom Central", // CONFIRM

  phone: { display: "057 352 1686", tel: "+27573521686" }, // CONFIRM: listed on AfricanAdvice, missing on Google
  email: "hello@ngwashengdental.co.za", // CONFIRM: demo address
  whatsapp: {
    number: "27672993797", // DEMO: onestweb's own number, so no message reaches the practice. CONFIRM the practice's before launch (was 27573521686)
    message: "Hi Ngwasheng Dental, I have a question.",
  },

  /** Demo hours: typical practice hours until the practice confirms. CONFIRM */
  hours: [
    { days: "Mon-Fri", open: "08:00", close: "17:00" },
    { days: "Sat", open: "08:00", close: "12:00" },
    { days: "Sun", closed: true },
  ] as { days: string; open?: string; close?: string; closed?: boolean }[],
  holidays: "Please call to check public holiday hours.", // CONFIRM

  dentist: {
    name: "Dr Ngwasheng", // CONFIRM full name
    title: "Dentist", // CONFIRM: add the exact qualification and HPCSA registration
  },

  credit: { label: "Website by onestweb", href: "https://onestweb.co.za" },
};

/* ==================================================================
   2. LINKS
   ================================================================== */

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Treatments", href: "/treatments" },
] as const;

/** The one main action, in the navbar, the phone menu and the pages. */
export const CTA = { label: "Book Appointment", href: "/#book" } as const;

export const FOOTER_LINKS: { label: string; href: string }[] = [
  ...NAV_LINKS,
  { label: "Words you'll hear", href: "/treatments#words" },
  { label: "Ask a question", href: "/#ask" },
  { label: "Hours and map", href: "/#find-us" },
  CTA,
  { label: "Privacy", href: "/privacy" },
];

export const whatsappHref = (text: string = SITE.whatsapp.message) =>
  `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(text)}`;
