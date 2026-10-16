import { useTranslation } from "react-i18next";

import homeImage from "../../assets/images/home.webp";

import type { MetaFunction } from "react-router";
import { buildSeoMeta, getSeoLanguage } from "../../seo/seo.meta";

import "../../styles/home.css";

export const meta: MetaFunction = ({ params }) => {
  return buildSeoMeta("home", getSeoLanguage(params.lang));
};


export default function HomePage() {
  const { t } = useTranslation();

  return (
    <section className="home-page">
      <h1 className="home-card__title">{t("home.subtitle")}</h1>
      <article className="home-card">
        <img
          src={homeImage}
          alt={t("home.imageAlt")}
          className="home-card__image"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />

        <div className="home-card__content">
          <h2 className="home-card__title">{t("home.title")}</h2>

          <p className="home-card__description">{t("home.description")}</p>
          <br />
          <section className="home-location">
            <div className="content-card">
              <h2 className="home-card__title">{t("home.location.title")}</h2>

              <p>{t("home.location.intro")}</p>
              <p>{t("home.location.paragraph1")}</p>
              <p>{t("home.location.paragraph2")}</p>
              <p>{t("home.location.paragraph3")}</p>
              <p>{t("home.location.paragraph4")}</p>
            </div>
          </section>
        </div>
      </article>
    </section>
  );
}
