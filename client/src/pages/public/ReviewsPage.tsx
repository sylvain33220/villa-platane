import { useState } from "react";
import { useTranslation } from "react-i18next";

import "../../styles/reviews.css";
import ReviewsList from "../../components/ReviewsList";
import FaqList from "../../components/FaqList";

type ReviewsTab = "reviews" | "faq";

export default function ReviewsPage() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<ReviewsTab>("reviews");

  return (
    <section className="reviews-page">
      <article className="reviews-card">
        <div className="reviews-card__header">
          <h1>{t("reviews.title")}</h1>

          <div
            className="reviews-tabs"
            role="tablist"
            aria-label={t("reviews.tabs.ariaLabel")}
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "reviews"}
              className={`reviews-tabs__button ${
                activeTab === "reviews"
                  ? "reviews-tabs__button--active"
                  : ""
              }`}
              onClick={() => setActiveTab("reviews")}
            >
              {t("reviews.tabs.reviews")}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "faq"}
              className={`reviews-tabs__button ${
                activeTab === "faq"
                  ? "reviews-tabs__button--active"
                  : ""
              }`}
              onClick={() => setActiveTab("faq")}
            >
              {t("reviews.tabs.faq")}
            </button>
          </div>
        </div>

        <div className="reviews-card__content">
          {activeTab === "reviews" ? (
            <ReviewsList />
          ) : (
            <FaqList />
          )}
        </div>
      </article>
    </section>
  );
}