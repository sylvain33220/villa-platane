import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { reviewsApi } from "../../api/service/reviews.api";
import type { Review } from "../../api/types/reviews.types";

import ReviewsList from "../../components/ReviewsList";
import FaqList from "../../components/FaqList";
import ReviewForm from "../../components/ReviewForm";

import "../../styles/reviews.css";

type ReviewsTab = "reviews" | "write-review" | "faq";

export default function ReviewsPage() {
  const { t } = useTranslation();

  const [activeTab, setActiveTab] = useState<ReviewsTab>("reviews");

  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadReviews() {
      try {
        setLoading(true);
        setError(false);

        const response = await reviewsApi.getAll({
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setReviews(response.reviews);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Reviews API error:", error);
          setError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadReviews();

    return () => controller.abort();
  }, []);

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
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "write-review"}
              className={`reviews-tabs__button ${
                activeTab === "write-review"
                  ? "reviews-tabs__button--active"
                  : ""
              }`}
              onClick={() => setActiveTab("write-review")}
            >
              {t("reviews.tabs.writeReview")}
            </button>
          </div>
        </div>

        <div className="reviews-card__content">
          {activeTab === "reviews" && (
            <>
              {loading ? (
                <p>{t("reviews.loading")}</p>
              ) : error ? (
                <p role="alert">{t("reviews.loadError")}</p>
              ) : (
                <ReviewsList reviews={reviews} />
              )}
            </>
          )}

          {activeTab === "write-review" && (
            <ReviewForm />
          )}

          {activeTab === "faq" && (
            <FaqList />
          )}
        </div>
      </article>
    </section>
  );
}