/* ==================================================================
   SITE (shared content for the whole site)
   ------------------------------------------------------------------
   The one place for the practice's name, contact details, hours and
   links. The navbar, footer, assistant, WhatsApp hand-off, contact
   page and metadata all read from here.

   TO CONFIRM before launch (search the code for CONFIRM):
     - WhatsApp number (the landline is used as a stand-in for the demo)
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
  tagline: "Welkom's dentist who explains everything.",
  description:
    "Ngwasheng Dental, 11 Mooi Street, Welkom. General dentistry explained in plain words: check-ups, fillings, extractions, root canals, dentures and more. Call 057 352 1686.",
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
  landmark: "On Mooi Street in Welkom Central, a short walk from the town centre", // CONFIRM

  phone: { display: "057 352 1686", tel: "+27573521686" }, // CONFIRM: listed on AfricanAdvice, missing on Google
  email: "hello@ngwashengdental.co.za", // CONFIRM: demo address
  whatsapp: {
    number: "27573521686", // CONFIRM: demo uses the landline; swap for the practice's WhatsApp number
    message: "Hi Ngwasheng Dental, I have a question.",
  },

  /** Demo hours: typical practice hours until the practice confirms. CONFIRM */
  hours: [
    { days: "Mon-Fri", open: "08:00", close: "17:00" },
    { days: "Sat", open: "08:00", close: "12:00" },
    { days: "Sun", closed: true },
  ] as { days: string; open?: string; close?: string; closed?: boolean }[],
  holidays: "Closed on public holidays. For emergencies, call and follow the message.", // CONFIRM

  dentist: {
    name: "Dr Ngwasheng", // CONFIRM full name
    title: "Dentist, BDS", // CONFIRM qualification
  },

  credit: { label: "Website by onestweb", href: "https://onestweb.co.za" },
};

/* ==================================================================
   2. LINKS
   ================================================================== */

export const NAV_LINKS = [
  { label: "Treatments, explained", href: "/explained" },
  { label: "Ask anything", href: "/ask" },
  { label: "Mooi Street", href: "/mooi-street" },
] as const;

export const FOOTER_LINKS: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  ...NAV_LINKS,
  { label: "Words you'll hear", href: "/explained#words" },
  { label: "Book in three questions", href: "/mooi-street#book" },
  { label: "Hours and map", href: "/mooi-street#find-us" },
  { label: "Privacy", href: "/privacy" },
];

export const whatsappHref = (text: string = SITE.whatsapp.message) =>
  `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(text)}`;
