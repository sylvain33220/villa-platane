import { useTranslation } from "react-i18next";

import homeImage from "../../assets/images/home.webp";

import "../../styles/home.css";

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <section className="home-page">
      <h1 className="home-card__title">
            {t("home.subtitle")}
          </h1>
      <article className="home-card">
        <img
          src={homeImage}
          alt={t("home.imageAlt")}
          className="home-card__image"
        />

        <div className="home-card__content">
          <h1 className="home-card__title">
            {t("home.title")}
          </h1>

          <p className="home-card__description">
            {t("home.description")}
          </p><br />
          <section className="home-location">
          <div className="content-card">
          <h2 className="home-card__title" >{t("home.location.title")}</h2>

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