import { useState, type FormEvent } from "react";
import { X } from "lucide-react";

import type {
  Review,
  CreateReviewInput,
} from "../../../api/types/admin/reviews.types";

import "../../../styles/review-modal.css";

interface Props {
  review: Review | null;
  isSaving: boolean;
  onClose: () => void;
  onSave: (payload: CreateReviewInput) => Promise<boolean>;
  onDelete: (publicId: string) => Promise<boolean>;
}

export default function ReviewModal({
  review,
  isSaving,
  onClose,
  onSave,
  onDelete,
}: Props) {
  const isEditing = review !== null;

  const [name, setName] = useState(review?.name ?? "");
  const [title, setTitle] = useState(review?.title ?? "");
  const [content, setContent] = useState(review?.content ?? "");
  const [language, setLanguage] = useState<"fr" | "en">(
    review?.language ?? "en",
  );
  const [visible, setVisible] = useState(review?.visible ?? false);

  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSaving) return;

    await onSave({
      name: name.trim(),
      title: title.trim(),
      content: content.trim(),
      language,
      visible,
    });
  };

  const handleDelete = async () => {
    if (!review || isSaving) return;

    await onDelete(review.publicId);
  };

  return (
    <div
      className="review-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSaving) {
          onClose();
        }
      }}
    >
      <section
        className="review-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-modal-title"
      >
        <header className="review-modal__header">
          <div>
            <h2 id="review-modal-title">
              {isEditing ? "Edit review" : "Add review"}
            </h2>

            <p>
              {isEditing
                ? "Update the guest review and its publication status."
                : "Create a new guest review."}
            </p>
          </div>

          <button
            type="button"
            className="review-modal__close"
            onClick={onClose}
            disabled={isSaving}
            aria-label="Close review editor"
          >
            <X size={20} />
          </button>
        </header>

        <form
          className="review-modal__form"
          onSubmit={(event) => void handleSubmit(event)}
        >
          <div className="review-modal__body">
            <div className="review-modal__grid">
              <label>
                <span>Guest name</span>
                <input
                  type="text"
                  value={name}
                  minLength={2}
                  maxLength={191}
                  required
                  disabled={isSaving}
                  onChange={(event) => setName(event.target.value)}
                />
              </label>

              <label>
                <span>Language</span>
                <select
                  value={language}
                  disabled={isSaving}
                  onChange={(event) =>
                    setLanguage(event.target.value as "fr" | "en")
                  }
                >
                  <option value="en">English</option>
                  <option value="fr">Français</option>
                </select>
              </label>
            </div>

            <label>
              <span>Review title</span>
              <input
                type="text"
                value={title}
                minLength={2}
                maxLength={255}
                required
                disabled={isSaving}
                onChange={(event) => setTitle(event.target.value)}
              />
            </label>

            <label>
              <span>Review content</span>
              <textarea
                value={content}
                minLength={10}
                maxLength={5000}
                rows={7}
                required
                disabled={isSaving}
                onChange={(event) => setContent(event.target.value)}
              />

              <small>{content.length} / 5000 characters</small>
            </label>

            <label className="review-modal__visibility">
              <input
                type="checkbox"
                checked={visible}
                disabled={isSaving}
                onChange={(event) => setVisible(event.target.checked)}
              />

              <span>
                <strong>Published on website</strong>
                <small>
                  {visible
                    ? "This review will be visible to visitors."
                    : "This review will remain unpublished."}
                </small>
              </span>
            </label>

            {confirmDelete && (
              <div className="review-modal__delete-confirmation" role="alert">
                <strong>Delete this review permanently?</strong>

                <p>
                  This action cannot be undone. The review will be removed from
                  the dashboard and website.
                </p>

                <div>
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => setConfirmDelete(false)}
                  >
                    Keep review
                  </button>

                  <button
                    type="button"
                    className="review-modal__danger"
                    disabled={isSaving}
                    onClick={() => void handleDelete()}
                  >
                    {isSaving ? "Deleting..." : "Yes, delete"}
                  </button>
                </div>
              </div>
            )}
          </div>

          {!confirmDelete && (
            <footer className="review-modal__footer">
              {isEditing && (
                <button
                  type="button"
                  className="review-modal__danger"
                  disabled={isSaving}
                  onClick={() => setConfirmDelete(true)}
                >
                  Delete
                </button>
              )}

              <button type="button" onClick={onClose} disabled={isSaving}>
                Cancel
              </button>

              <button
                type="submit"
                className="review-modal__submit"
                disabled={isSaving}
              >
                {isSaving
                  ? "Saving..."
                  : isEditing
                    ? "Save changes"
                    : "Create review"}
              </button>
            </footer>
          )}
        </form>
      </section>
    </div>
  );
}
