
import { useLocation } from "react-router";

import {
  getLanguageFromPath,
} from "../i18n";

import type { SeoPage } from "./seo.config";
import { buildSeoSchema } from "./seo.schema";

const PAGE_PATHS: Record<string, SeoPage> = {
  "": "home",
  gite: "gite",
  grounds: "grounds",
  "things-to-do": "thingsToDo",
  reviews: "reviews",
  prices: "prices",
  booking: "booking",
  contact: "contact",
};

export default function SeoJsonLd() {
  const { pathname } = useLocation();

  const segments = pathname.split("/").filter(Boolean);

  const languageSegment = segments[0];

  if (
    languageSegment !== "fr" &&
    languageSegment !== "en"
  ) {
    return null;
  }

  const page = PAGE_PATHS[segments[1] ?? ""];

  if (!page || segments.length > 2) {
    return null;
  }

  const language = getLanguageFromPath(pathname);

  const schema = buildSeoSchema(page, language);

  const json = JSON.stringify(schema).replace(
    /</g,
    "\\u003c",
  );

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
