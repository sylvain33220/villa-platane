
import type { MetaDescriptor } from "react-router";

import {
  seoConfig,
  type SeoLanguage,
  type SeoPage,
} from "./seo.config";

import { getSeoUrl } from "./seo.urls";

export function getSeoLanguage(
  language: string | undefined,
): SeoLanguage {
  return language === "en" ? "en" : "fr";
}

export function buildSeoMeta(
  page: SeoPage,
  language: SeoLanguage,
): MetaDescriptor[] {
  const { title, description } = seoConfig[page][language];

  const canonical = getSeoUrl(page, language);
  const frenchUrl = getSeoUrl(page, "fr");
  const englishUrl = getSeoUrl(page, "en");

  return [
    { title },

    {
      name: "description",
      content: description,
    },

    // URL canonique propre à chaque langue
    {
      tagName: "link",
      rel: "canonical",
      href: canonical,
    },

    // Versions linguistiques réciproques
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: "fr",
      href: frenchUrl,
    },
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: "en",
      href: englishUrl,
    },

    // Langue par défaut
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: "x-default",
      href: frenchUrl,
    },

    // Open Graph
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:site_name",
      content: "Villa Platane",
    },
    {
      property: "og:title",
      content: title,
    },
    {
      property: "og:description",
      content: description,
    },
    {
      property: "og:url",
      content: canonical,
    },
    {
      property: "og:locale",
      content: language === "fr" ? "fr_FR" : "en_GB",
    },
    {
      property: "og:locale:alternate",
      content: language === "fr" ? "en_GB" : "fr_FR",
    },

    // Twitter / X
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:title",
      content: title,
    },
    {
      name: "twitter:description",
      content: description,
    },
  ];
}
