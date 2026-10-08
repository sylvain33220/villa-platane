import { useState } from "react";
import { useTranslation } from "react-i18next";

import "../../styles/booking-enquiry-form.css";

interface BookingEnquiryFormProps {
  onCancel: () => void;
  initialArrival?: string;
  initialDeparture?: string;
}

export default function BookingEnquiryForm({
  onCancel,
  initialArrival = "",
  initialDeparture = "",
}: BookingEnquiryFormProps) {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    arrival: initialArrival,
    departure: initialDeparture,
    adults: 1,
    children: 0,
    comment: "",
  });

  const handleChange = (
    event:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        name === "adults" || name === "children"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    console.log(formData);

    // API plus tard
  };

  return (
    <form
      className="booking-enquiry-form"
      onSubmit={handleSubmit}
    >
      <div className="booking-enquiry-form__grid">
        <label>
          <span>{t("booking.enquiry.name")}</span>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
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
          <span>{t("booking.enquiry.arrival")}</span>

          <input
            type="date"
            name="arrival"
            value={formData.arrival}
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
            min={formData.arrival || undefined}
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
        >
          {t("booking.enquiry.submit")}
        </button>
      </div>
    </form>
  );
}