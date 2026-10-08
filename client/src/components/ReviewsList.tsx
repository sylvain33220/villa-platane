import { useTranslation } from "react-i18next";

import "../styles/reviews-list.css";

export interface Review {
  id: string;
  authorName: string;
  content: string;
  rating?: number | null;
  createdAt?: string | null;
}

interface ReviewsListProps {
  reviews?: Review[];
}

export default function ReviewsList({
  reviews = [],
}: ReviewsListProps) {
  const { t, i18n } = useTranslation();

  if (reviews.length === 0) {
    return (
      <div className="reviews-list__empty">
        {t("reviews.empty")}
      </div>
    );
  }

  const locale = i18n.language === "fr" ? "fr-FR" : "en-GB";

  return (
    <div className="reviews-list">
      {reviews.map((review) => (
        <article
          key={review.id}
          className="review-card"
        >
          <header className="review-card__header">
            <strong className="review-card__author">
              {review.authorName}
            </strong>

            {review.rating != null && (
              <span
                className="review-card__rating"
                aria-label={t("reviews.rating", {
                  rating: review.rating,
                })}
              >
                {"★".repeat(review.rating)}
              </span>
            )}
          </header>

          <p className="review-card__content">
            {review.content}
          </p>

          {review.createdAt && (
            <time
              className="review-card__date"
              dateTime={review.createdAt}
            >
              {new Intl.DateTimeFormat(locale, {
                year: "numeric",
                month: "long",
              }).format(new Date(review.createdAt))}
            </time>
          )}
        </article>
      ))}
    </div>
  );
}