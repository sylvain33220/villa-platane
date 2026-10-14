import { useState } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";

import type {
  AvailabilityBlock,
  CreateAvailabilityBlockInput,
} from "../../../api/types/admin/availability-blocks.types";
import "../../../styles/availability-block-modal.css";
interface Props {
  block: AvailabilityBlock | null;
  initialDate?: string;
  isSaving: boolean;
  onClose: () => void;
  onSave: (payload: CreateAvailabilityBlockInput) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

const getInitialValues = (
  block: AvailabilityBlock | null,
  initialDate?: string,
): CreateAvailabilityBlockInput => ({
  startDate: block?.startDate ?? initialDate ?? "",
  endDate: block?.endDate ?? "",
  label: block?.label ?? "",
  notes: block?.notes ?? "",
});

export default function AvailabilityBlockModal({
  block,
  initialDate,
  isSaving,
  onClose,
  onSave,
  onDelete,
}: Props) {
  const [formData, setFormData] = useState(() =>
    getInitialValues(block, initialDate),
  );

  const [confirmDelete, setConfirmDelete] = useState(false);

  const isEditing = block !== null;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSaving) return;

    if (
      !formData.startDate ||
      !formData.endDate ||
      formData.endDate <= formData.startDate
    ) {
      toast.error("End date must be after start date.");
      return;
    }

    await onSave({
      startDate: formData.startDate,
      endDate: formData.endDate,
      label: formData.label?.trim() || null,
      notes: formData.notes?.trim() || null,
    });
  };

  return (
    <div className="availability-block-modal__backdrop" role="presentation">
      <section
        className="availability-block-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="availability-block-modal-title"
      >
        <header className="availability-block-modal__header">
          <h2 id="availability-block-modal-title">
            {isEditing ? "Edit blocked period" : "Block dates"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </header>

        <form onSubmit={(event) => void handleSubmit(event)}>
          <div className="availability-block-modal__fields">
            <label>
              <span>Start date</span>
              <input
                type="date"
                value={formData.startDate}
                onChange={(event) =>
                  setFormData((previous) => ({
                    ...previous,
                    startDate: event.target.value,
                  }))
                }
                required
              />
            </label>

            <label>
              <span>End date (checkout / available again)</span>
              <input
                type="date"
                min={formData.startDate || undefined}
                value={formData.endDate}
                onChange={(event) =>
                  setFormData((previous) => ({
                    ...previous,
                    endDate: event.target.value,
                  }))
                }
                required
              />
            </label>

            <label>
              <span>Label</span>
              <input
                type="text"
                maxLength={255}
                value={formData.label ?? ""}
                onChange={(event) =>
                  setFormData((previous) => ({
                    ...previous,
                    label: event.target.value,
                  }))
                }
                placeholder="e.g. Family stay"
              />
            </label>

            <label>
              <span>Notes (optional)</span>
              <textarea
                rows={3}
                value={formData.notes ?? ""}
                onChange={(event) =>
                  setFormData((previous) => ({
                    ...previous,
                    notes: event.target.value,
                  }))
                }
              />
            </label>
          </div>

          <p className="availability-block-modal__hint">
            The end date is not blocked. The property becomes available again on
            that date.
          </p>

          {confirmDelete && (
            <div className="availability-block-modal__warning" role="alert">
              <p>Delete this blocked period?</p>
              <p>
                The dates will become available again unless another restriction
                applies.
              </p>

              <div className="availability-block-modal__actions">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => setConfirmDelete(false)}
                >
                  Keep block
                </button>

                <button
                  type="button"
                  className="availability-block-modal__danger"
                  disabled={isSaving}
                  onClick={() => {
                    if (block) void onDelete(block.id);
                  }}
                >
                  {isSaving ? "Deleting..." : "Yes, delete"}
                </button>
              </div>
            </div>
          )}

          {!confirmDelete && (
            <footer className="availability-block-modal__actions">
              {isEditing && (
                <button
                  type="button"
                  className="availability-block-modal__danger"
                  disabled={isSaving}
                  onClick={() => setConfirmDelete(true)}
                >
                  Delete block
                </button>
              )}

              <button type="button" onClick={onClose} disabled={isSaving}>
                Cancel
              </button>

              <button
                type="submit"
                className="availability-block-modal__submit"
                disabled={isSaving}
              >
                {isSaving
                  ? "Saving..."
                  : isEditing
                    ? "Save changes"
                    : "Block dates"}
              </button>
            </footer>
          )}
        </form>
      </section>
    </div>
  );
}
