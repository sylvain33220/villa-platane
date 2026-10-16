
import { useMemo, type ReactNode } from "react";
import { I18nextProvider } from "react-i18next";
import SeoJsonLd from "./seo/SeoJsonLd";

import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";

import { Toaster } from "sonner";

import AdminAuthProvider from "./contexts/AdminAuthProvider";

import {
  createI18n,
  getLanguageFromPath,
} from "./i18n";

import "./styles/reset.css";
import "./styles/variables.css";
import "./styles/global.css";

export function Layout({
  children,
}: {
  children: ReactNode;
}) {
  const { pathname } = useLocation();
  const language = getLanguageFromPath(pathname);
  
  const isAdminRoute =
  pathname === "/admin" || pathname.startsWith("/admin/");

  return (
    <html lang={language}>
      <head>
        <meta charSet="UTF-8" />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        />

        <meta name="theme-color" content="#ccdcaa" />

        <link
          rel="icon"
          type="image/webp"
          href="/favicon.webp"
        />
        {isAdminRoute && (
          <meta name="robots" content="noindex, nofollow" />
        )}
        <Meta />
        <Links />
        <SeoJsonLd />
      </head>

      <body>
        {children}

        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  const { pathname } = useLocation();

  const language = getLanguageFromPath(pathname);


  const i18n = useMemo(
    () => createI18n(language),
    [language],
  );

  return (
    <I18nextProvider i18n={i18n} key={language}>
      <AdminAuthProvider>
        <Outlet />

        <Toaster
          position="top-center"
          richColors
          closeButton
          duration={3500}
        />
      </AdminAuthProvider>
    </I18nextProvider>
  );
}
