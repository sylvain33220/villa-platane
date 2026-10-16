import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { availabilityApi } from "../../api/service/availability.api";
import type { UnavailablePeriod } from "../../api/types/availability.types";

import AvailabilitySearch from "../../components/booking/AvailabilitySearch";
import AvailabilityCalendar from "../../components/booking/AvailabilityCalendar";
import AvailabilityLegend from "../../components/booking/AvailabilityLegend";
import BookingEnquiryModal from "../../components/booking/BookingEnquiryModal";
import { toast } from "sonner";
import { isRangeAvailable } from "../../utils/availability";

import type { MetaFunction } from "react-router";
import { buildSeoMeta, getSeoLanguage } from "../../seo/seo.meta";

import "../../styles/booking.css";

export const meta: MetaFunction = ({ params }) => {
  return buildSeoMeta("booking", getSeoLanguage(params.lang));
};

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

  const [unavailablePeriods, setUnavailablePeriods] = useState<
    UnavailablePeriod[]
  >([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const handleAvailabilitySearch = (arrival: string, departure: string) => {
    if (loading || error) {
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

    if (arrival < todayString || departure <= arrival) {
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

    setSelectedDates({ arrival, departure });

    toast.success(t("booking.search.available"), {
      id: "availability-success",
    });
  };
  useEffect(() => {
    const controller = new AbortController();

    async function loadAvailability() {
      try {
        setLoading(true);
        setError(false);

        const response = await availabilityApi.getAll({
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setUnavailablePeriods(response.data.unavailablePeriods);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Availability API error:", error);
          setError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadAvailability();

    return () => controller.abort();
  }, []);
  const refreshAvailability = async () => {
    try {
      const response = await availabilityApi.getAll();

      setUnavailablePeriods(response.data.unavailablePeriods);
    } catch (error) {
      console.error("Availability refresh error:", error);
    }
  };
  return (
    <>
      <section className="booking-page">
        <article className="booking-card">
          <div className="booking-card__content">
            <h1>{t("booking.title")}</h1>

            <p>{t("booking.intro")}</p>

            <AvailabilitySearch
              key={`${selectedDates.arrival}-${selectedDates.departure}`}
              arrival={selectedDates.arrival}
              departure={selectedDates.departure}
              onSearch={handleAvailabilitySearch}
            />

            <AvailabilityLegend />

            {loading ? (
              <p>{t("booking.availability.loading")}</p>
            ) : error ? (
              <p role="alert">{t("booking.availability.error")}</p>
            ) : (
              <AvailabilityCalendar
                key={`${selectedDates.arrival || "initial"}`}
                unavailablePeriods={unavailablePeriods}
                selectedDates={selectedDates}
                onDateRangeChange={setSelectedDates}
              />
            )}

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
        unavailablePeriods={unavailablePeriods}
        availabilityLoading={loading}
        availabilityError={error}
        onDatesChange={setSelectedDates}
        onReservationCreated={refreshAvailability}
      />
    </>
  );
}
