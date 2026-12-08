import hero from "@/assets/hero.jpg";
import stillLife from "@/assets/still-life.jpg";
import diffuser from "@/assets/diffuser.jpg";
import corporate from "@/assets/corporate.jpg";
import festival from "@/assets/festival.jpg";
import privateImg from "@/assets/private.jpg";
import oils from "@/assets/oils.jpg";

export const images = { hero, stillLife, diffuser, corporate, festival, private: privateImg, oils };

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
  { id: "weddings", title: "Wedding Fragrance Experiences", image: hero,
    text: "Fragrance solutions for wedding ceremonies, receptions, engagements and celebrations." },
  { id: "corporate", title: "Corporate Events", image: corporate,
    text: "Fragrance experiences for conferences, launches, exhibitions and professional gatherings." },
  { id: "festivals", title: "Festivals & Celebrations", image: festival,
    text: "Special fragrance experiences for festive occasions and celebrations." },
  { id: "private", title: "Private Parties", image: privateImg,
    text: "Personalised fragrance experiences for birthdays, anniversaries and private gatherings." },
];

export type Product = { slug: string; name: string; category: string; image: string; description: string; applications: string[] };
export const products: Product[] = [
  { slug: "automatic-spray-system", name: "Automatic Fragrance Spray System", category: "Automatic Fragrance Spray Systems", image: diffuser,
    description: "A discreet, programmable spray system that gently refreshes a space at set intervals.", applications: ["Venues", "Reception halls", "Lobbies"] },
  { slug: "commercial-diffuser", name: "Commercial Fragrance Diffuser", category: "Commercial Fragrance Diffusers", image: diffuser,
    description: "A refined diffuser designed for larger spaces and event setups.", applications: ["Banquet halls", "Exhibitions", "Hotels"] },
  { slug: "portable-diffuser", name: "Portable Fragrance Diffuser", category: "Portable Fragrance Diffusers", image: diffuser,
    description: "A compact diffuser that moves with your celebration from room to room.", applications: ["Private homes", "Mandaps", "Suites"] },
  { slug: "fragrance-oils", name: "Fragrance Oils & Refills", category: "Fragrance Oils and Refills", image: oils,
    description: "Curated fragrance oils from our collection, prepared for diffusion.", applications: ["Diffuser refills", "Signature scents"] },
  { slug: "accessories", name: "Accessories & Components", category: "Accessories and Components", image: oils,
    description: "Replacement parts and accessories for your fragrance equipment.", applications: ["Maintenance", "Installations"] },
];

export const families = ["Floral", "Woody", "Oriental", "Fresh", "Sweet"] as const;
export type Family = (typeof families)[number];
export const fragrances: { name: string; family: Family; profile: string; uses: string }[] = [
  { name: "Rose", family: "Floral", profile: "Velvety, romantic and timeless.", uses: "Weddings, receptions" },
  { name: "Jasmine", family: "Floral", profile: "Heady white florals of an Indian summer night.", uses: "Mehendi, sangeet" },
  { name: "Lavender", family: "Floral", profile: "Calm, airy and softly herbal.", uses: "Suites, lounges" },
  { name: "Sandalwood", family: "Woody", profile: "Creamy, sacred and warm.", uses: "Ceremonies, pujas" },
  { name: "Cedarwood", family: "Woody", profile: "Dry, grounded and refined.", uses: "Corporate spaces" },
  { name: "Oud", family: "Oriental", profile: "Deep, resinous and regal.", uses: "Grand evenings" },
  { name: "Amber", family: "Oriental", profile: "Golden, glowing and enveloping.", uses: "Receptions, galas" },
  { name: "Musk", family: "Oriental", profile: "Soft, skin-like and lingering.", uses: "Private parties" },
  { name: "Citrus", family: "Fresh", profile: "Bright, sparkling and uplifting.", uses: "Day events, launches" },
  { name: "Green Tea", family: "Fresh", profile: "Clean, serene and gentle.", uses: "Conferences" },
  { name: "Aquatic", family: "Fresh", profile: "Cool, breezy and crisp.", uses: "Outdoor venues" },
  { name: "Vanilla", family: "Sweet", profile: "Warm, comforting and smooth.", uses: "Birthdays" },
  { name: "Caramel", family: "Sweet", profile: "Rich, golden and indulgent.", uses: "Winter celebrations" },
  { name: "Warm Spices", family: "Sweet", profile: "Cardamom, clove and cinnamon.", uses: "Festivals, Diwali" },
];

export const gallery = [
  { src: hero, cat: "Weddings" }, { src: corporate, cat: "Corporate Events" }, { src: festival, cat: "Festivals" },
  { src: privateImg, cat: "Private Celebrations" }, { src: stillLife, cat: "Fragrance Installations" }, { src: diffuser, cat: "Our Products" },
  { src: oils, cat: "Our Products" }, { src: festival, cat: "Festivals" },
];
