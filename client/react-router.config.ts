
import type { Config } from "@react-router/dev/config";

const publicPages = [
  "",
  "gite",
  "grounds",
  "things-to-do",
  "reviews",
  "prices",
  "booking",
  "contact",
];

export default {
  appDirectory: "src",

  ssr: false,

  prerender: ["fr", "en"].flatMap((lang) =>
    publicPages.map((page) =>
      page ? `/${lang}/${page}` : `/${lang}`,
    ),
  ),
} satisfies Config;
