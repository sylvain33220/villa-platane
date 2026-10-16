import { SITE_URL } from "./seo.urls";
import type { SeoLanguage } from "./seo.config";
export interface PropertyImage {
  filename: string;
  altFr: string;
  altEn: string;
  url: string;
}

type ImageInput = Omit<PropertyImage, "url">;

const images: ImageInput[] = [
  {
    filename: "villa-platane-exterieur.webp",
    altFr: "Vue extérieure de Villa Platane à Agnac",
    altEn: "Exterior view of Villa Platane in Agnac",
  },
  {
    filename: "villa-platane-salon.webp",
    altFr: "Salon de Villa Platane avec espace de détente",
    altEn: "Living room and seating area at Villa Platane",
  },
  {
    filename: "villa-platane-salle-de-bain.webp",
    altFr: "Salle de bain du gîte Villa Platane",
    altEn: "Bathroom at Villa Platane holiday home",
  },
  {
    filename: "villa-platane-chambre-01.webp",
    altFr: "Première chambre de Villa Platane",
    altEn: "First bedroom at Villa Platane",
  },
  {
    filename: "villa-platane-chambre-02.webp",
    altFr: "Deuxième chambre de Villa Platane",
    altEn: "Second bedroom at Villa Platane",
  },
  {
    filename: "villa-platane-chambre-03.webp",
    altFr: "Troisième chambre de Villa Platane",
    altEn: "Third bedroom at Villa Platane",
  },
  {
    filename: "villa-platane-cuisine.webp",
    altFr: "Cuisine équipée de Villa Platane",
    altEn: "Equipped kitchen at Villa Platane",
  },
  {
    filename: "villa-platane-piscine.webp",
    altFr: "Piscine extérieure de Villa Platane à Agnac",
    altEn: "Outdoor swimming pool at Villa Platane in Agnac",
  },
];

export const PROPERTY_IMAGES: PropertyImage[] = images.map(
  (image) => ({
    ...image,
    url: `${SITE_URL}/images/villa-platane/${image.filename}`,
  }),
);

export const PROPERTY = {
  identifier: "villa-platane-agnac",
  name: "Villa Platane",

  address: {
    streetAddress: "529 Route de l'Église d'Agnac",
    addressLocality: "Agnac",
    addressRegion: "Lot-et-Garonne",
    postalCode: "47800",
    addressCountry: "FR",
  },

  geo: {
    latitude: 44.656275,
    longitude: 0.36991,
  },

  accommodation: {
    bedrooms: 3,
    bathrooms: 3,

    // À compléter après vérification
    maxGuests: 6,
  },

  amenities: {
    pool: true,
    poolType: "Outdoor",
    ovenStove: true,
  },

  // URLs absolues des vraies photos de l'hébergement
  images: PROPERTY_IMAGES,
} as const;



export function getPropertyImageAlt(
  image: PropertyImage,
  language: SeoLanguage,
): string {
  return language === "fr" ? image.altFr : image.altEn;
}