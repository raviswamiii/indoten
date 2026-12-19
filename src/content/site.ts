/**
 * ALL WEBSITE CONTENT LIVES HERE.
 * Edit text, company details, links and images in this one file.
 *
 * Text formatting in titles and paragraphs:
 *   "\n"     starts a new line
 *   "*text*" highlights the words (gold italic)
 */
import { Globe2, Leaf, PackageCheck, Ship, Sprout, Truck } from "lucide-react";

import { brand, legalName } from "./brand";
import hero960 from "@/assets/hero-960.webp";
import hero1792 from "@/assets/hero-1792.webp";
import herbsImage from "@/assets/product-herbs.webp";
import herbsImageSmall from "@/assets/product-herbs-480.webp";
import seasoningsImage from "@/assets/product-seasonings.webp";
import seasoningsImageSmall from "@/assets/product-seasonings-480.webp";
import spicesImage from "@/assets/product-spices.webp";
import spicesImageSmall from "@/assets/product-spices-480.webp";

/* ---------- Company details (used across the whole site) ---------- */
const location = {
  street: "2-45-8 Akabane",
  district: "Kita-ku",
  city: "Tokyo",
  country: "Japan",
  countryCode: "JP",
};
const address = [
  `${location.street}, ${location.district}`,
  `${location.city}, ${location.country}`,
];

export const company = {
  name: legalName,
  director: "Swami Uma Shanker",
  founded: "2026-01", // year-month, used by search engines
  location,
  address,
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.join(", "))}`,
  brand: {
    name: brand.name.toUpperCase(),
    tagline: `${brand.legalSuffix.toUpperCase()} · TOKYO, JAPAN`,
  },
};

/* ---------- Page sections and navigation ---------- */
export const sectionIds = {
  about: "about",
  products: "products",
  why: "why-us",
  contact: "contact",
};

export const navLinks = [
  { label: "Our story", href: `#${sectionIds.about}` },
  { label: "Our products", href: `#${sectionIds.products}` },
  { label: `Why ${brand.name}`, href: `#${sectionIds.why}` },
];

export const contactLink = { label: "Let’s connect", href: `#${sectionIds.contact}` };

/* ---------- Search engine and social sharing ---------- */
export const seo = {
  // Your live website address, without a trailing slash, e.g. "https://www.example.com".
  // Needed for the canonical link, share previews and search-engine business details.
  siteUrl: "https://indoten.vercel.app",
  shareImage: "/og-image.jpg", // 1200x630 image in /public, shown when the link is shared
  themeColor: "#f8f5ed", // browser bar color on phones (matches the page background)
  // Fallback description for any page that doesn't set its own.
  siteDescription:
    "International spices, herbs, and seasonings. Wholesale distribution across Japan.",
  // Home page:
  title: `${legalName} | Bringing the world's flavors to Japan`,
  description: `Tokyo-based importer and wholesale distributor of spices, herbs, and seasonings. Discover ${legalName}, serving wholesale customers across Japan.`,
  shareTitle: `${legalName} | Global flavors. Local trust.`,
  shareDescription:
    "International spices, herbs, and seasonings for wholesale customers across Japan.",
};

/* ---------- Hero (top of the page) ---------- */
export const hero = {
  image: hero1792,
  imageSrcSet: `${hero960} 960w, ${hero1792} 1792w`,
  imageAlt: "Bowls of turmeric, paprika and cumin with whole spices on a dark wooden table",
  title: "Bringing the world’s\nflavors *to Japan.*",
  text: "Exceptional spices, herbs, and seasonings.\nSourced globally. Delivered with care.",
  button: { label: "Explore our products", href: `#${sectionIds.products}` },
  note: "YOUR WHOLESALE PARTNER IN JAPAN",
  bottomText: "ROOTED IN EXPERIENCE. DRIVEN BY FLAVOR.",
  bottomLink: { label: `Discover ${brand.name}`, href: `#${sectionIds.about}` },
};

export const trustPoints = [
  { icon: Globe2, text: "International sourcing" },
  { icon: Leaf, text: "A diverse product range" },
  { icon: PackageCheck, text: "Wholesale across Japan" },
];

/* ---------- Our story ---------- */
export const about = {
  title: "Global flavors.\n*Lasting relationships.*",
  paragraphs: [
    `Based in Tokyo, ${legalName} connects international markets with wholesale customers across Japan through a diverse range of spices, herbs, and seasonings.`,
    "Established in January 2026, our company is built on management experience across various companies. That foundation brings deep market understanding, effective marketing, and trusted customer relationships to everything we do.",
  ],
  link: { label: "Grow with us", href: `#${sectionIds.contact}` },
  // How the business works, shown as three connected steps (the last one is highlighted).
  steps: [
    { icon: Globe2, title: "Sourced worldwide", text: "From trusted international markets" },
    { icon: Ship, title: "Imported to Tokyo", text: "Handled by our team in Kita-ku" },
    { icon: Truck, title: "Delivered across Japan", text: "Wholesale supply for businesses" },
  ],
};

/* ---------- Products ---------- */
export const products = {
  title: "Small ingredients.\n*Extraordinary possibilities.*",
  text: "From everyday essentials to distinctive flavors,\ndiscover the heart of our wholesale offering.",
  items: [
    {
      name: "Spices",
      description:
        "Rich aromas. Vibrant colors. The essential ingredients that bring every dish to life.",
      image: spicesImage,
      imageSrcSet: `${spicesImageSmall} 480w, ${spicesImage} 720w`,
      imageAlt: "Turmeric and paprika in a clay bowl with cinnamon sticks and star anise",
    },
    {
      name: "Herbs",
      description:
        "Naturally fragrant herbs, sourced from international markets for distinctive flavor.",
      image: herbsImage,
      imageSrcSet: `${herbsImageSmall} 480w, ${herbsImage} 720w`,
      imageAlt: "Dried herbs and bay leaves in a stoneware bowl with fresh rosemary and oregano",
    },
    {
      name: "Seasonings",
      description: "A world of flavor in every blend, made for the diverse needs of your business.",
      image: seasoningsImage,
      imageSrcSet: `${seasoningsImageSmall} 480w, ${seasoningsImage} 720w`,
      imageAlt: "Mixed peppercorns and chili flakes in a dark bowl with a wooden scoop",
    },
  ],
};

/* ---------- Why us ---------- */
export const why = {
  title: "More than a supplier.\n*A partner in your growth.*",
  text: "We combine international sourcing with local market understanding to help your business move forward.",
  values: [
    {
      icon: Globe2,
      title: "International perspective",
      text: "A diverse range of ingredients from global markets, brought closer to your business.",
    },
    {
      icon: Sprout,
      title: "Experience that matters",
      text: "Management expertise across companies, with a strong understanding of customers and markets.",
    },
    {
      icon: PackageCheck,
      title: "Built on relationships",
      text: "Wholesale distribution grounded in established customer connections and a long-term outlook.",
    },
  ],
};

/* ---------- Contact ---------- */
export const contact = {
  title: "Your next chapter\nstarts with *good ingredients.*",
  text: "Looking for a wholesale partner in Japan?\nWe look forward to connecting with your business.",
  directorLabel: "MANAGING DIRECTOR",
  mapLinkLabel: "View location",
};

/* ---------- Footer ---------- */
export const footer = {
  slogan: "Global flavors.\n*Local trust.*",
  about:
    "Bringing spices, herbs, and seasonings from international markets to wholesale customers across Japan.",
  origin: "Sourced globally. Rooted in Tokyo.",
  navTitle: `Explore ${brand.name}`,
  locationTitle: "Find us in Tokyo",
  mapLinkLabel: "View on Google Maps",
  directorLabel: "Managing director",
  copyright: `© 2026 ${company.name} All rights reserved.`,
};
