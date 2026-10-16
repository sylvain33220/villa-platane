
import type { SeoLanguage, SeoPage } from "./seo.config";

// À remplacer par le domaine définitif avant le déploiement.
export const SITE_URL = "https://www.villaplatane.fr"; // a remplacer en prod si besoin

const pagePaths: Record<SeoPage, string> = {
  home: "",
  gite: "gite",
  grounds: "grounds",
  thingsToDo: "things-to-do",
  reviews: "reviews",
  prices: "prices",
  booking: "booking",
  contact: "contact",
};

export function getSeoUrl(
  page: SeoPage,
  language: SeoLanguage,
): string {
  const path = pagePaths[page];

  return `${SITE_URL}/${language}${path ? `/${path}` : "/"}`;
}

export const SEO_PAGES = Object.keys(pagePaths) as SeoPage[];