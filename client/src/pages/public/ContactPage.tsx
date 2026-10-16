import { useState } from "react";
import { useTranslation } from "react-i18next";

import ContactDetails from "../../components/contact/ContactDetails";
import ContactMap from "../../components/contact/ContactMap";
import DirectionsModal from "../../components/contact/DirectionsModal";

import type { MetaFunction } from "react-router";
import { buildSeoMeta, getSeoLanguage } from "../../seo/seo.meta";

export const meta: MetaFunction = ({ params }) => {
  return buildSeoMeta("contact", getSeoLanguage(params.lang));
};

import "../../styles/contact.css";

export default function ContactPage() {
  const { t } = useTranslation();
  const [isDirectionsOpen, setIsDirectionsOpen] = useState(false);

  return (
    <>
      <section className="contact-page">
        <article className="contact-card">
          <div className="contact-card__content">
            <h1 className="contact-card__title">{t("contact.title")}</h1>

            <ContactDetails />
          </div>

          <ContactMap onDirections={() => setIsDirectionsOpen(true)} />

          <div className="contact-card__content">
            <section className="contact-travel">
              <h2>{t("contact.travel.title")}</h2>

              <p>{t("contact.travel.airports")}</p>
              <p>{t("contact.travel.rail")}</p>
              <p>{t("contact.travel.car")}</p>
              <p>{t("contact.travel.routes")}</p>
            </section>

            <section className="contact-legal">
              <h2>{t("contact.legal.title")}</h2>

              <p>{t("contact.legal.siret")}</p>
              <p>{t("contact.legal.mediation")}</p>
              <p>{t("contact.legal.acceptation")}</p>
            </section>
          </div>
        </article>
      </section>

      <DirectionsModal
        isOpen={isDirectionsOpen}
        onClose={() => setIsDirectionsOpen(false)}
      />
    </>
  );
}
