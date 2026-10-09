import { useState } from "react";
import { useTranslation } from "react-i18next";
import { isRangeAvailable } from "../../utils/availability";
import { toast } from "sonner";
import type { UnavailablePeriod } from "../../api/types/availability.types";
import { ApiError } from "../../api/api.error";
import { reservationsApi } from "../../api/service/reservations.api";

import type {
  CreateReservationPayload,
} from "../../api/types/reservations.types";

import "../../styles/booking-enquiry-form.css";

interface BookingEnquiryFormProps {
  onCancel: () => void;
  initialArrival?: string;
  initialDeparture?: string;
  unavailablePeriods: UnavailablePeriod[];
  availabilityLoading: boolean;
  availabilityError: boolean;
  onDatesChange: (dates: {
    arrival: string;
    departure: string;
  }) => void;
}

export default function BookingEnquiryForm({
  onCancel,
  initialArrival = "",
  initialDeparture = "",
  unavailablePeriods,
  availabilityLoading,
  availabilityError,
  onDatesChange,
}: BookingEnquiryFormProps) {
  const { t, i18n } = useTranslation();
 
const [formData, setFormData] = useState({
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  arrival: initialArrival,
  departure: initialDeparture,
  adults: 1,
  children: 0,
  comment: "",
});

const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
  event:
    | React.ChangeEvent<HTMLInputElement>
    | React.ChangeEvent<HTMLTextAreaElement>,
) => {
  const { name, value } = event.target;

  setFormData((previous) => {
    if (name === "arrival") {
      return {
        ...previous,
        arrival: value,
        departure:
          previous.departure && previous.departure <= value
            ? ""
            : previous.departure,
      };
    }

    return {
      ...previous,
      [name]:
        name === "adults" || name === "children"
          ? Number(value)
          : value,
    };
  });
};

const handleSubmit = async (
  event: React.FormEvent<HTMLFormElement>,
) => {
  event.preventDefault();

  if (isSubmitting) return;

  const {
    firstName,
    lastName,
    email,
    phone,
    arrival,
    departure,
    adults,
    children,
    comment,
  } = formData;

  if (availabilityLoading || availabilityError) {
    toast.error(t("booking.availability.error"), {
      id: "availability-error",
    });
    return;
  }

  const today = new Date();

  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  if (
    !arrival ||
    !departure ||
    arrival < todayString ||
    departure <= arrival
  ) {
    toast.error(t("booking.calendar.invalidRange"), {
      id: "availability-error",
    });
    return;
  }

  if (!isRangeAvailable(arrival, departure, unavailablePeriods)) {
    toast.error(t("booking.calendar.rangeUnavailable"), {
      id: "availability-error",
    });
    return;
  }

  if (
    !Number.isInteger(adults) ||
    !Number.isInteger(children) ||
    adults < 1 ||
    children < 0 ||
    adults + children > 6
  ) {
    toast.error(t("booking.enquiry.invalidGuests"), {
      id: "booking-guests-error",
    });
    return;
  }

  const payload: CreateReservationPayload = {
    startDate: arrival,
    endDate: departure,
    guestFirstName: firstName.trim(),
    guestLastName: lastName.trim(),
    guestEmail: email.trim(),
    guestPhone: phone.trim() || null,
    adults,
    children,
    notes: comment.trim() || null,
    language: i18n.resolvedLanguage?.startsWith("en")
      ? "en"
      : "fr",
  };

  try {
    setIsSubmitting(true);

    const response = await reservationsApi.create(payload);

    // Synchronisation des dates avec la page
    onDatesChange({
      arrival: response.data.reservation.startDate.slice(0, 10),
      departure: response.data.reservation.endDate.slice(0, 10),
    });

    toast.success(t("booking.enquiry.success"), {
      id: "booking-success",
      duration: 6000,
    });

    onCancel();
  } catch (error) {
  if (error instanceof ApiError && error.statusCode === 409) {
    toast.error(t("booking.enquiry.periodUnavailable"));
  } else {
    toast.error(t("booking.enquiry.submitError"));
  }
} finally {
    setIsSubmitting(false);
  }
};
const today = new Date();

const todayString = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0"),
].join("-");
  return (
    <form
      className="booking-enquiry-form"
      onSubmit={handleSubmit}
    >
      <div className="booking-enquiry-form__grid">
        <label>
          <span>{t("booking.enquiry.firstName")}</span>

          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            maxLength={100}
            autoComplete="given-name"
            required
          />
        </label>

        <label>
          <span>{t("booking.enquiry.lastName")}</span>

          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            maxLength={100}
            autoComplete="family-name"
            required
          />
        </label>

        <label>
          <span>{t("booking.enquiry.email")}</span>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          <span>{t("booking.enquiry.phone")}</span>

          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            maxLength={50}
            autoComplete="tel"
          />
        </label>

        <label>
          <span>{t("booking.enquiry.arrival")}</span>

          <input
            type="date"
            name="arrival"
            value={formData.arrival}
            min={todayString}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          <span>{t("booking.enquiry.departure")}</span>

          <input
            type="date"
            name="departure"
            value={formData.departure}
            min={formData.arrival || todayString}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          <span>{t("booking.enquiry.adults")}</span>

          <input
            type="number"
            name="adults"
            min={1}
            max={6}
            value={formData.adults}
            onChange={handleChange}
          />
        </label>

        <label>
          <span>{t("booking.enquiry.children")}</span>

          <input
            type="number"
            name="children"
            min={0}
            max={6}
            value={formData.children}
            onChange={handleChange}
          />
        </label>
      </div>

      <label className="booking-enquiry-form__comment">
        <span>{t("booking.enquiry.comment")}</span>

        <textarea
          name="comment"
          rows={5}
          value={formData.comment}
          onChange={handleChange}
        />
      </label>

      <div className="booking-enquiry-form__info">
        <p>{t("booking.capacity")}</p>
        <p>{t("booking.cot")}</p>
      </div>

      <div className="booking-enquiry-form__actions">
        <button
          type="button"
          className="booking-enquiry-form__cancel"
          onClick={onCancel}
        >
          {t("booking.enquiry.cancel")}
        </button>

       <button
          type="submit"
          className="booking-enquiry-form__submit"
          disabled={
            isSubmitting ||
            availabilityLoading ||
            availabilityError
          }
        >
          {isSubmitting
            ? t("booking.enquiry.submitting")
            : t("booking.enquiry.submit")}
        </button>
      </div>
    </form>
  );
}