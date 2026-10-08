import { useState } from "react";
import { useTranslation } from "react-i18next";

import AvailabilitySearch from "../../components/booking/AvailabilitySearch";
import AvailabilityCalendar from "../../components/booking/AvailabilityCalendar";
import AvailabilityLegend from "../../components/booking/AvailabilityLegend";
import BookingEnquiryModal from "../../components/booking/BookingEnquiryModal";

import "../../styles/booking.css";

export default function BookingPage() {
  const { t } = useTranslation();

  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  const [selectedDates, setSelectedDates] = useState<{
    arrival: string;
    departure: string;
  }>({
    arrival: "",
    departure: "",
  });

  return (
    <>
      <section className="booking-page">
        <article className="booking-card">
          <div className="booking-card__content">
            <h1>{t("booking.title")}</h1>

            <p>{t("booking.intro")}</p>

            <AvailabilitySearch />

            <AvailabilityLegend />

            <AvailabilityCalendar
              onDateRangeChange={setSelectedDates}
            />

            <div className="booking-card__actions">
              <button
                type="button"
                className="booking-card__enquiry-button"
                onClick={() => setIsEnquiryOpen(true)}
              >
                {t("booking.enquiry.open")}
              </button>
            </div>

            <div className="booking-card__information">
              <p>{t("booking.capacity")}</p>
              <p>{t("booking.cot")}</p>
            </div>
          </div>
        </article>
      </section>

      <BookingEnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        arrival={selectedDates.arrival}
        departure={selectedDates.departure}
      />
    </>
  );
}