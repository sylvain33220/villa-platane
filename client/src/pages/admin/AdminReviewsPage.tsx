import { useEffect, useMemo, useState } from "react";
import { Check, EyeOff, MessageSquareText, Plus, Pencil } from "lucide-react";
import { toast } from "sonner";

import { adminReviewsApi } from "../../api/service/admin/reviews.api";
import ReviewModal from "../../components/admin/reviews/ReviewModal";
import type {
  Review,
  CreateReviewInput,
} from "../../api/types/admin/reviews.types";

import "../../styles/admin-reviews.css";

type ReviewFilter = "all" | "pending" | "published";

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [filter, setFilter] = useState<ReviewFilter>("all");

  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [savingId, setSavingId] = useState<string | null>(null);

  const [editingReview, setEditingReview] = useState<Review | null>(null);

  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  const [isReviewSaving, setIsReviewSaving] = useState(false);

  const openCreateReview = () => {
    setEditingReview(null);
    setIsReviewModalOpen(true);
  };

  const openEditReview = (review: Review) => {
    setEditingReview(review);
    setIsReviewModalOpen(true);
  };

  const closeReviewModal = () => {
    if (isReviewSaving) return;

    setIsReviewModalOpen(false);
    setEditingReview(null);
  };
  const refreshReviews = async () => {
    const response = await adminReviewsApi.getAll();
    setReviews(response.reviews);
  };

  const handleSaveReview = async (
    payload: CreateReviewInput,
  ): Promise<boolean> => {
    if (isReviewSaving) return false;

    setIsReviewSaving(true);

    try {
      if (editingReview) {
        await adminReviewsApi.update(editingReview.publicId, payload);

        toast.success("Review updated successfully.");
      } else {
        await adminReviewsApi.create(payload);

        toast.success("Review created successfully.");
      }

      await refreshReviews();

      setIsReviewModalOpen(false);
      setEditingReview(null);

      return true;
    } catch (error) {
      console.error("Failed to save review:", error);
      toast.error("Unable to save review.");
      return false;
    } finally {
      setIsReviewSaving(false);
    }
  };
  const handleDeleteReview = async (publicId: string): Promise<boolean> => {
    if (isReviewSaving) return false;

    setIsReviewSaving(true);

    try {
      await adminReviewsApi.remove(publicId);

      setReviews((previous) =>
        previous.filter((review) => review.publicId !== publicId),
      );

      toast.success("Review deleted successfully.");

      setIsReviewModalOpen(false);
      setEditingReview(null);

      return true;
    } catch (error) {
      console.error("Failed to delete review:", error);
      toast.error("Unable to delete review.");
      return false;
    } finally {
      setIsReviewSaving(false);
    }
  };
  useEffect(() => {
    const controller = new AbortController();

    const loadReviews = async () => {
      try {
        const response = await adminReviewsApi.getAll({
          signal: controller.signal,
        });

        if (controller.signal.aborted) return;

        setReviews(response.reviews);
      } catch (error) {
        if (controller.signal.aborted) return;

        console.error("Failed to load reviews:", error);
        setHasError(true);
        toast.error("Unable to load reviews.");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    void loadReviews();

    return () => controller.abort();
  }, []);

  const counts = useMemo(
    () => ({
      all: reviews.length,
      pending: reviews.filter((review) => !review.visible).length,
      published: reviews.filter((review) => review.visible).length,
    }),
    [reviews],
  );

  const filteredReviews = useMemo(() => {
    const filtered = reviews.filter((review) => {
      if (filter === "pending") return !review.visible;
      if (filter === "published") return review.visible;
      return true;
    });

    return [...filtered].sort(
      (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
    );
  }, [reviews, filter]);

  const handleToggleVisibility = async (review: Review) => {
    if (savingId) return;

    setSavingId(review.publicId);

    try {
      await adminReviewsApi.update(review.publicId, {
        visible: !review.visible,
      });

      // On utilise la liste renvoyée par GET pour ne pas
      // dépendre de la structure de réponse du PATCH.
      const response = await adminReviewsApi.getAll();

      setReviews(response.reviews);

      toast.success(
        review.visible
          ? "Review hidden successfully."
          : "Review published successfully.",
      );
    } catch (error) {
      console.error("Failed to update review:", error);
      toast.error("Unable to update review.");
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="admin-reviews-page">
      <header className="admin-reviews-page__header">
        <div>
          <h1>Guest reviews</h1>
          <p>Manage reviews submitted by your guests.</p>
        </div>

        <MessageSquareText size={28} />
        <button
          type="button"
          className="admin-reviews-page__add"
          onClick={openCreateReview}
        >
          <Plus size={18} />
          Add review
        </button>
      </header>

      <div className="admin-reviews-page__filters">
        {(
          [
            ["all", "All"],
            ["pending", "Unpublished"],
            ["published", "Published"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            className={
              filter === value
                ? "admin-reviews-page__filter admin-reviews-page__filter--active"
                : "admin-reviews-page__filter"
            }
            onClick={() => setFilter(value)}
            aria-pressed={filter === value}
          >
            {label}
            <span>{counts[value]}</span>
          </button>
        ))}
      </div>

      {isLoading ? (
        <p>Loading reviews...</p>
      ) : hasError ? (
        <p>Unable to load reviews.</p>
      ) : filteredReviews.length === 0 ? (
        <div className="admin-reviews-page__empty">
          No reviews in this category.
        </div>
      ) : (
        <div className="admin-reviews-page__list">
          {filteredReviews.map((review) => (
            <article key={review.publicId} className="admin-review-card">
              <div className="admin-review-card__header">
                <div>
                  <h2>{review.title}</h2>
                  <p>
                    {review.name}
                    {" · "}
                    {review.language?.toUpperCase() ?? "—"}
                  </p>
                </div>

                <span
                  className={
                    review.visible
                      ? "admin-review-card__status admin-review-card__status--published"
                      : "admin-review-card__status admin-review-card__status--pending"
                  }
                >
                  {review.visible ? "Published" : "Unpublished"}
                </span>
              </div>

              <p className="admin-review-card__content">{review.content}</p>

              <footer className="admin-review-card__footer">
                <time>{review.createdAt.slice(0, 10)}</time>
                <div className="admin-review-card__actions">
                  <button
                    type="button"
                    className={
                      review.visible
                        ? "admin-review-card__button admin-review-card__button--hide"
                        : "admin-review-card__button admin-review-card__button--publish"
                    }
                    disabled={savingId !== null}
                    onClick={() => void handleToggleVisibility(review)}
                  >
                    {review.visible ? (
                      <EyeOff size={16} />
                    ) : (
                      <Check size={16} />
                    )}

                    {savingId === review.publicId
                      ? "Saving..."
                      : review.visible
                        ? "Hide review"
                        : "Publish review"}
                  </button>
                  <button
                    type="button"
                    className="admin-review-card__button admin-review-card__button--edit"
                    disabled={savingId !== null}
                    onClick={() => openEditReview(review)}
                  >
                    <Pencil size={16} />
                    Edit
                  </button>
                </div>
              </footer>
            </article>
          ))}
        </div>
      )}
      {isReviewModalOpen && (
        <ReviewModal
          key={editingReview?.publicId ?? "new"}
          review={editingReview}
          isSaving={isReviewSaving}
          onClose={closeReviewModal}
          onSave={handleSaveReview}
          onDelete={handleDeleteReview}
        />
      )}
    </div>
  );
}
