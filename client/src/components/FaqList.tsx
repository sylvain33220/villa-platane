import { useState } from "react";
import { useTranslation } from "react-i18next";

import "../styles/faq-list.css";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export default function FaqList() {
  const { t } = useTranslation();
  const [openId, setOpenId] = useState<string | null>(null);

  const faqs: FaqItem[] = [
    {
      id: "capacity",
      question: t("reviews.faq.capacity.question"),
      answer: t("reviews.faq.capacity.answer"),
    },
    {
      id: "bedrooms",
      question: t("reviews.faq.bedrooms.question"),
      answer: t("reviews.faq.bedrooms.answer"),
    },
    {
      id: "bathrooms",
      question: t("reviews.faq.bathrooms.question"),
      answer: t("reviews.faq.bathrooms.answer"),
    },
    {
      id: "accessibility",
      question: t("reviews.faq.accessibility.question"),
      answer: t("reviews.faq.accessibility.answer"),
    },
    {
      id: "size",
      question: t("reviews.faq.size.question"),
      answer: t("reviews.faq.size.answer"),
    },
    {
      id: "privacy",
      question: t("reviews.faq.privacy.question"),
      answer: t("reviews.faq.privacy.answer"),
    },
    {
      id: "pets",
      question: t("reviews.faq.pets.question"),
      answer: t("reviews.faq.pets.answer"),
    },
    {
      id: "gettingThere",
      question: t("reviews.faq.gettingThere.question"),
      answer: t("reviews.faq.gettingThere.answer"),
    },
    {
      id: "connections",
      question: t("reviews.faq.connections.question"),
      answer: t("reviews.faq.connections.answer"),
    },
    {
      id: "nearestTown",
      question: t("reviews.faq.nearestTown.question"),
      answer: t("reviews.faq.nearestTown.answer"),
    },
    {
      id: "parking",
      question: t("reviews.faq.parking.question"),
      answer: t("reviews.faq.parking.answer"),
    },
    {
      id: "activities",
      question: t("reviews.faq.activities.question"),
      answer: t("reviews.faq.activities.answer"),
    },
    {
      id: "car",
      question: t("reviews.faq.car.question"),
      answer: t("reviews.faq.car.answer"),
    },
  ];

  return (
    <div className="faq-list">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;

        return (
          <article
            key={faq.id}
            className={`faq-item ${isOpen ? "faq-item--open" : ""}`}
          >
            <button
              type="button"
              className="faq-item__question"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : faq.id)}
            >
              <span>{faq.question}</span>
              <span className="faq-item__icon" aria-hidden="true">
                {isOpen ? "−" : "+"}
              </span>
            </button>

            {isOpen && (
              <div className="faq-item__answer">
                <p>{faq.answer}</p>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}