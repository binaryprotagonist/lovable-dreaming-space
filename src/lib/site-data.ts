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

export const services = [
  {
    id: "weddings",
    title: "Wedding Fragrance Experiences",
    image: wedding,
    text: "Fragrance solutions for wedding ceremonies, receptions, engagements and celebrations.",
  },
  {
    id: "corporate",
    title: "Corporate Events",
    image: corporate,
    text: "Fragrance experiences for conferences, launches, exhibitions and professional gatherings.",
  },
  {
    id: "festivals",
    title: "Festivals & Celebrations",
    image: festival,
    text: "Special fragrance experiences for festive occasions and celebrations.",
  },
  {
    id: "private",
    title: "Private Parties",
    image: privateImg,
    text: "Personalised fragrance experiences for birthdays, anniversaries and private gatherings.",
  },
];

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
  { src: hero, cat: "Weddings", caption: "A palace courtyard prepared for the ceremony" },
  { src: wedding, cat: "Weddings", caption: "Candlelit mandap aisle" },
  { src: corporate, cat: "Corporate Events", caption: "Keynote and conference stage" },
  { src: festival, cat: "Festivals", caption: "Festive celebrations under a canopy of lights" },
  { src: privateImg, cat: "Private Celebrations", caption: "Birthday dessert table with florals" },
];
