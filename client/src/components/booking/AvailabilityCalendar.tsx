import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import type { UnavailablePeriod } from "../../api/types/availability.types";
import { isDateUnavailable, isRangeAvailable } from "../../utils/availability";
import { toast } from "sonner";
import "../../styles/availability-calendar.css";

type AvailabilityStatus = "available" | "unavailable";

interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  status: AvailabilityStatus;
}

interface AvailabilityCalendarProps {
  unavailablePeriods: UnavailablePeriod[];
  selectedDates: {
    arrival: string;
    departure: string;
  };
  onDateRangeChange: (dates: {
    arrival: string;
    departure: string;
  }) => void;
}

function formatDateForInput(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function isSameDate(date1: Date, date2: Date) {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}

function getMonthDays(
  year: number,
  month: number,
  unavailablePeriods: UnavailablePeriod[],
): CalendarDay[] {
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);

  const firstWeekDay =
    (firstDayOfMonth.getDay() + 6) % 7;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const days: CalendarDay[] = [];

  for (let index = firstWeekDay; index > 0; index -= 1) {
    days.push({
      date: new Date(year, month, 1 - index),
      isCurrentMonth: false,
      status: "unavailable",
    });
  }

  for (let day = 1; day <= lastDayOfMonth.getDate(); day++) {
    const date = new Date(year, month, day);

    const isPast = date < today;

    const unavailable = isDateUnavailable(
      formatDateForInput(date),
      unavailablePeriods,
    );

    days.push({
      date,
      isCurrentMonth: true,
      status:
        isPast || unavailable
          ? "unavailable"
          : "available",
    });
  }

  while (days.length % 7 !== 0) {
    const nextDay =
      days.length -
      firstWeekDay -
      lastDayOfMonth.getDate() +
      1;

    days.push({
      date: new Date(year, month + 1, nextDay),
      isCurrentMonth: false,
      status: "unavailable",
    });
  }

  return days;
}

export default function AvailabilityCalendar({
  unavailablePeriods,
  selectedDates,
  onDateRangeChange,
}: AvailabilityCalendarProps) {
  const { t, i18n } = useTranslation();

  const today = new Date();

  const [displayedDate, setDisplayedDate] = useState(() => {
  if (selectedDates.arrival) {
    const [year, month] = selectedDates.arrival
      .split("-")
      .map(Number);

    return new Date(year, month - 1, 1);
  }

  const today = new Date();

  return new Date(today.getFullYear(), today.getMonth(), 1);
});
const [selectionError, setSelectionError] = useState<string | null>(null);
const arrivalDate = selectedDates.arrival
  ? new Date(`${selectedDates.arrival}T12:00:00`)
  : null;

const departureDate = selectedDates.departure
  ? new Date(`${selectedDates.departure}T12:00:00`)
  : null;

  const locale =
    i18n.language === "fr" ? "fr-FR" : "en-GB";

  const days = useMemo(
    () =>
      getMonthDays(
        displayedDate.getFullYear(),
        displayedDate.getMonth(),
        unavailablePeriods,
      ),
    [displayedDate, unavailablePeriods],
  );
  const todayMonth = new Date(
  today.getFullYear(),
  today.getMonth(),
  1,
);

const isCurrentMonthDisplayed =
  displayedDate.getFullYear() === todayMonth.getFullYear() &&
  displayedDate.getMonth() === todayMonth.getMonth();
  const monthLabel = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
  }).format(displayedDate);

  const weekDays =
    locale === "fr-FR"
      ? [
          "Lun",
          "Mar",
          "Mer",
          "Jeu",
          "Ven",
          "Sam",
          "Dim",
        ]
      : [
          "Mon",
          "Tue",
          "Wed",
          "Thu",
          "Fri",
          "Sat",
          "Sun",
        ];

  const handlePreviousMonth = () => {
    setDisplayedDate(
      (previous) =>
        new Date(
          previous.getFullYear(),
          previous.getMonth() - 1,
          1,
        ),
    );
  };

  const handleNextMonth = () => {
    setDisplayedDate(
      (previous) =>
        new Date(
          previous.getFullYear(),
          previous.getMonth() + 1,
          1,
        ),
    );
  };

 const handleDateClick = (
  date: Date,
  isAvailable: boolean,
) => {
  if (!isAvailable) {
    toast.error(t("booking.calendar.dateUnavailable"), {
      id: "availability-error",
    });
    return;
  }

  if (!arrivalDate || departureDate || date <= arrivalDate) {
    onDateRangeChange({
      arrival: formatDateForInput(date),
      departure: "",
    });

    return;
  }

  const arrival = formatDateForInput(arrivalDate);
  const departure = formatDateForInput(date);

  if (!isRangeAvailable(arrival, departure, unavailablePeriods)) {
    toast.error(t("booking.calendar.rangeUnavailable"), {
      id: "availability-error",
    });
    setSelectionError(t("booking.calendar.rangeUnavailable"));
    return;
  }

  onDateRangeChange({ arrival, departure });

  toast.success(t("booking.search.available"), {
    id: "availability-success",
  });
};
  return (
    <section
      className="availability-calendar"
      aria-label={t("booking.calendar.title")}
    >
      <div className="availability-calendar__header">
        <button
          type="button"
          className="availability-calendar__nav-button"
          onClick={handlePreviousMonth}
          disabled={isCurrentMonthDisplayed}
          aria-label={t("booking.calendar.previousMonth")}
        >
          ‹
        </button>

        <h2 className="availability-calendar__month">
          {monthLabel}
        </h2>

        <button
          type="button"
          className="availability-calendar__nav-button"
          onClick={handleNextMonth}
          aria-label={t(
            "booking.calendar.nextMonth",
          )}
        >
          ›
        </button>
      </div>

      <div className="availability-calendar__weekdays">
        {weekDays.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>

      <div className="availability-calendar__grid">
        {days.map(
          ({ date, isCurrentMonth, status }) => {
            const formattedDate =
              new Intl.DateTimeFormat(locale, {
                day: "numeric",
                month: "long",
                year: "numeric",
              }).format(date);

            const isAvailable =
              isCurrentMonth &&
              status === "available";

            const isArrival =
              arrivalDate !== null &&
              isSameDate(date, arrivalDate);

            const isDeparture =
              departureDate !== null &&
              isSameDate(date, departureDate);

            const isInRange =
              arrivalDate !== null &&
              departureDate !== null &&
              date > arrivalDate &&
              date < departureDate;

            return (
              <button
                key={formatDateForInput(date)}
                type="button"
                aria-disabled={!isAvailable}
                onClick={() =>
                  handleDateClick(
                    date,
                    isAvailable,
                  )
                }
                className={[
                  "availability-calendar__day",

                  !isCurrentMonth
                    ? "availability-calendar__day--outside"
                    : "",

                  isAvailable
                    ? "availability-calendar__day--available"
                    : "",

                  isCurrentMonth &&
                  !isAvailable
                    ? "availability-calendar__day--unavailable"
                    : "",

                  isInRange
                    ? "availability-calendar__day--selected-range"
                    : "",

                  isArrival
                    ? "availability-calendar__day--selected-start"
                    : "",

                  isDeparture
                    ? "availability-calendar__day--selected-end"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-label={
                  isAvailable
                    ? t(
                        "booking.calendar.availableDate",
                        {
                          date: formattedDate,
                        },
                      )
                    : t(
                        "booking.calendar.unavailableDate",
                        {
                          date: formattedDate,
                        },
                      )
                }
              >
                {date.getDate()}
              </button>
            );
          },
        )}
      </div>
      {selectionError && (
  <p
    className="availability-calendar__error"
    role="alert"
  >
    {selectionError}
  </p>
)}
    </section>
  );
}