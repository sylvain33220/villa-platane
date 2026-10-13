import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import BookingEnquiryForm from "./BookingEnquiryForm";
import type { UnavailablePeriod } from "../../api/types/availability.types";
import "../../styles/booking-enquiry-modal.css";

interface BookingEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  arrival?: string;
  departure?: string;
  unavailablePeriods: UnavailablePeriod[];
  availabilityLoading: boolean;
  availabilityError: boolean;
  onDatesChange: (dates: {
    arrival: string;
    departure: string;
  }) => void;
  onReservationCreated: () => void;
}

export default function BookingEnquiryModal({
  isOpen,
  onClose,
  arrival,
  departure,
  unavailablePeriods,
  availabilityLoading,
  availabilityError,
  onDatesChange,
  onReservationCreated,
}: BookingEnquiryModalProps) {
  const { t } = useTranslation();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="booking-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-enquiry-title"
    >
      <button
        type="button"
        className="booking-modal__backdrop"
        onClick={onClose}
        aria-label={t("booking.enquiry.close")}
      />

      <div className="booking-modal__content">
        <div className="booking-modal__header">
          <h2 id="booking-enquiry-title">
            {t("booking.enquiry.title")}
          </h2>

          <button
            type="button"
            className="booking-modal__close"
            onClick={onClose}
            aria-label={t("booking.enquiry.close")}
          >
            ×
          </button>
        </div>

        <BookingEnquiryForm
          onCancel={onClose}
          initialArrival={arrival}
          initialDeparture={departure}
          unavailablePeriods={unavailablePeriods}
          availabilityLoading={availabilityLoading}
          availabilityError={availabilityError}
          onDatesChange={onDatesChange}
          onReservationCreated={onReservationCreated}
        />
      </div>
    </div>
  );
}