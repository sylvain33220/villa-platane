import { useTranslation } from "react-i18next";

import type { Review } from "../api/types/reviews.types";

import "../styles/reviews-list.css";

interface ReviewsListProps {
  reviews: Review[];
}

function formatReviewDate(value: string, locale: string) {
  // MySQL renvoie YYYY-MM-DD HH:mm:ss.
  // On extrait uniquement la date pour éviter
  // les différences de parsing entre navigateurs.
  const datePart = value.slice(0, 10);
  const [year, month, day] = datePart.split("-").map(Number);

  const date = new Date(year, month - 1, day);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
  }).format(date);
}

export default function ReviewsList({
  reviews,
}: ReviewsListProps) {
  const { t, i18n } = useTranslation();

  const locale = i18n.resolvedLanguage?.startsWith("en")
    ? "en-GB"
    : "fr-FR";

  if (reviews.length === 0) {
    return (
      <div className="reviews-list__empty">
        {t("reviews.empty")}
      </div>
    );
  }

  return (
    <div className="reviews-list">
      {reviews.map((review) => (
        <article
          key={review.publicId}
          className="review-card"
        >
          <header className="review-card__header">
            <div className="review-card__identity">
              <strong className="review-card__author">
                {review.name}
              </strong>

              <h2 className="review-card__title">
                {review.title}
              </h2>
            </div>
          </header>

          <p className="review-card__content">
            {review.content}
          </p>

          {review.createdAt && (
            <time
              className="review-card__date"
              dateTime={review.createdAt.slice(0, 10)}
            >
              {formatReviewDate(review.createdAt, locale)}
            </time>
          )}
        </article>
      ))}
    </div>
  );
}