import { useState } from "react";
import { useTranslation } from "react-i18next";

import "../../styles/availability-search.css";

interface AvailabilitySearchProps {
  onSearch?: (arrival: string, departure: string) => void;
}

export default function AvailabilitySearch({
  onSearch,
}: AvailabilitySearchProps) {
  const { t } = useTranslation();

  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!arrival || !departure) {
      return;
    }

    onSearch?.(arrival, departure);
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
            value={arrival}
            onChange={(event) => setArrival(event.target.value)}
          />
        </label>

        <label className="availability-search__field">
          <span>{t("booking.search.departure")}</span>

          <input
            type="date"
            value={departure}
            min={arrival || undefined}
            onChange={(event) => setDeparture(event.target.value)}
          />
        </label>
      </div>

      <button
        type="submit"
        className="availability-search__submit"
        disabled={!arrival || !departure}
      >
        {t("booking.search.submit")}
      </button>
    </form>
  );
}