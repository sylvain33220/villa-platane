
// import { useEffect } from "react";
// import { Navigate, Outlet, useParams } from "react-router-dom";
// import { useTranslation } from "react-i18next";

// type SupportedLanguage = "fr" | "en";

// function isSupportedLanguage(
//   language: string | undefined,
// ): language is SupportedLanguage {
//   return language === "fr" || language === "en";
// }

// export default function PublicLanguageLayout() {
//   const { lang } = useParams<{ lang: string }>();
//   const { i18n } = useTranslation();

//   useEffect(() => {
//     if (isSupportedLanguage(lang) && i18n.resolvedLanguage !== lang) {
//       void i18n.changeLanguage(lang);
//     }
//   }, [lang, i18n]);

//   if (!isSupportedLanguage(lang)) {
//     return <Navigate to="/fr/" replace />;
//   }

//   // Évite d'afficher la mauvaise langue pendant la transition.
//   if (i18n.resolvedLanguage !== lang) {
//     return null;
//   }

//   return <Outlet />;
// }


import { Navigate, Outlet, useParams } from "react-router";

import type { SupportedLanguage } from "../i18n";

function isSupportedLanguage(
  language: string | undefined,
): language is SupportedLanguage {
  return language === "fr" || language === "en";
}

export default function PublicLanguageLayout() {
  const { lang } = useParams<{ lang: string }>();

  if (!isSupportedLanguage(lang)) {
    return <Navigate to="/fr/" replace />;
  }

  return <Outlet />;
}
