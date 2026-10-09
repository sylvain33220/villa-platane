import { useState } from "react";
import type { FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

import "../../styles/availability-search.css";

interface AvailabilitySearchProps {
  arrival: string;
  departure: string;
  onSearch: (arrival: string, departure: string) => void;
}

export default function AvailabilitySearch({
  arrival,
  departure,
  onSearch,
}: AvailabilitySearchProps) {
  const { t } = useTranslation();

  const [draftArrival, setDraftArrival] = useState(arrival);
  const [draftDeparture, setDraftDeparture] = useState(departure);



  const today = (() => {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  })();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!draftArrival || !draftDeparture) return;

    if (
      draftArrival < today ||
      draftDeparture <= draftArrival
    ) {
      toast.error(t("booking.calendar.invalidRange"), {
        id: "availability-error",
      });

      return;
    }

    onSearch(draftArrival, draftDeparture);
  };

  return (
    <form
      className="availability-search"
      onSubmit={handleSubmit}
    >
      <div className="availability-search__fields">
        <label className="availability-search__field">
          <span>{t("booking.search.arrival")}</span>

          <input
            type="date"
            value={draftArrival}
            min={today}
            onChange={(event) => {
              const value = event.target.value;

              setDraftArrival(value);

              if (draftDeparture && draftDeparture <= value) {
                setDraftDeparture("");
              }
            }}
          />
        </label>

        <label className="availability-search__field">
          <span>{t("booking.search.departure")}</span>

          <input
            type="date"
            value={draftDeparture}
            min={draftArrival || today}
            onChange={(event) =>
              setDraftDeparture(event.target.value)
            }
          />
        </label>
      </div>

      <button
        type="submit"
        className="availability-search__submit"
        disabled={!draftArrival || !draftDeparture}
      >
        {t("booking.search.submit")}
      </button>
    </form>
  );
}