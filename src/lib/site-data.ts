import hero from "@/assets/hero.jpg";
import homeHero from "@/assets/home-hero.jpg";
import wedding from "@/assets/wedding.jpg";
import corporate from "@/assets/corporate.jpg";
import festival from "@/assets/festival.jpg";
import privateImg from "@/assets/private.jpg";

export const images = { hero, homeHero, wedding, corporate, festival, private: privateImg };

// Replace with the real business number (country code, no +).
export const WHATSAPP_NUMBER = "910000000000";
export const CONTACT = {
  phone: "+91 00000 00000",
  email: "hello@mehkamluxe.com",
  instagram: "https://instagram.com/mehkamluxe",
  address: "Address to be confirmed",
  locations: "Service locations to be confirmed",
};

export function whatsappLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** What MEHKAM LUXE sells. Shown as the numbered list on Home and in detail on Services. */
export const services = [
  {
    id: "signature-scent",
    title: "Signature Scent Creation",
    short: "A bespoke fragrance that becomes part of your brand, venue or celebration.",
    text: "We work with you to compose a scent that carries your identity: guided through fragrance families, refined over samples, and finished as a signature you can use at every touchpoint.",
    points: ["Fragrance consultation", "Curated scent samples", "Refinement to a final signature"],
  },
  {
    id: "event-scenting",
    title: "Event Scenting",
    short:
      "Weddings, corporate events, festivals and private celebrations, scented from arrival to farewell.",
    text: "Each event is planned space by space, so the entrance, the main venue and the intimate corners each carry the right note at the right intensity, without overpowering guests.",
    points: ["Weddings & receptions", "Corporate events & launches", "Festivals & private parties"],
  },
  {
    id: "ambient-scenting",
    title: "Ambient Scenting for Spaces",
    short: "Discreet, consistent fragrance for hotels, offices, showrooms and retail spaces.",
    text: "A considered scent makes a space memorable. We design a fragrance programme for your venue and keep it performing consistently, day after day.",
    points: ["Hotels & hospitality", "Offices & showrooms", "Retail & restaurants"],
  },
  {
    id: "diffusion",
    title: "Diffusion, Installation & Care",
    short: "Modern diffusion solutions set up, calibrated and looked after by our team.",
    text: "We select the right diffusion method for each space, install it before guests or customers arrive, and manage refills and adjustments so the experience never fades.",
    points: ["Site assessment", "Installation & calibration", "Refills & ongoing care"],
  },
] as const;

/** Occasions we scent. Used for the Home "Occasions" row, the Contact form and the Gallery. */
export const occasions = [
  {
    id: "weddings",
    title: "Weddings",
    image: wedding,
    text: "Ceremonies, receptions and engagements.",
  },
  {
    id: "corporate",
    title: "Corporate Events",
    image: corporate,
    text: "Conferences, launches and exhibitions.",
  },
  {
    id: "festivals",
    title: "Festivals & Celebrations",
    image: festival,
    text: "Festive occasions and gatherings.",
  },
  {
    id: "private",
    title: "Private Parties",
    image: privateImg,
    text: "Birthdays, anniversaries and private dinners.",
  },
] as const;

/** Spaces named in the hero, in the style of a venue list. */
export const spaces = [
  "Hotels",
  "Offices",
  "Showrooms",
  "Retail",
  "Weddings",
  "Corporate Events",
  "Private Celebrations",
] as const;

export const galleryCategories = [
  "All",
  "Weddings",
  "Corporate Events",
  "Festivals",
  "Private Celebrations",
] as const;
export const gallery: {
  src: string;
  cat: Exclude<(typeof galleryCategories)[number], "All">;
  caption: string;
}[] = [
  { src: homeHero, cat: "Weddings", caption: "Floral mandap in a palace garden" },
  { src: hero, cat: "Weddings", caption: "A palace courtyard prepared for the ceremony" },
  { src: wedding, cat: "Weddings", caption: "Candlelit mandap aisle" },
  { src: corporate, cat: "Corporate Events", caption: "Keynote and conference stage" },
  { src: festival, cat: "Festivals", caption: "Festive celebrations under a canopy of lights" },
  { src: privateImg, cat: "Private Celebrations", caption: "Birthday dessert table with florals" },
];
