import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import "../../styles/availability-calendar.css";

type AvailabilityStatus = "available" | "unavailable";

interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  status: AvailabilityStatus;
}

interface AvailabilityCalendarProps {
  onDateRangeChange?: (dates: {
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
): CalendarDay[] {
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);

  const firstWeekDay =
    firstDayOfMonth.getDay() === 0
      ? 6
      : firstDayOfMonth.getDay() - 1;

  const days: CalendarDay[] = [];

  for (let index = firstWeekDay; index > 0; index -= 1) {
    const date = new Date(year, month, 1 - index);

    days.push({
      date,
      isCurrentMonth: false,
      status: "unavailable",
    });
  }

  for (
    let day = 1;
    day <= lastDayOfMonth.getDate();
    day += 1
  ) {
    const date = new Date(year, month, day);

    /*
     * TEMPORAIRE :
     * on simule quelques indisponibilités.
     * Cette logique disparaîtra quand on branchera l'API.
     */
    const unavailable =
      day === 5 ||
      day === 6 ||
      day === 12 ||
      day === 13 ||
      day === 14 ||
      day === 21;

    days.push({
      date,
      isCurrentMonth: true,
      status: unavailable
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
  onDateRangeChange,
}: AvailabilityCalendarProps) {
  const { t, i18n } = useTranslation();

  const today = new Date();

  const [displayedDate, setDisplayedDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );

  const [arrivalDate, setArrivalDate] =
    useState<Date | null>(null);

  const [departureDate, setDepartureDate] =
    useState<Date | null>(null);

  const locale =
    i18n.language === "fr" ? "fr-FR" : "en-GB";

  const days = useMemo(
    () =>
      getMonthDays(
        displayedDate.getFullYear(),
        displayedDate.getMonth(),
      ),
    [displayedDate],
  );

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
      return;
    }

    /*
     * Pas encore de date d'arrivée,
     * ou une plage est déjà complète :
     * on démarre une nouvelle sélection.
     */
    if (!arrivalDate || departureDate) {
      setArrivalDate(date);
      setDepartureDate(null);

      onDateRangeChange?.({
        arrival: formatDateForInput(date),
        departure: "",
      });

      return;
    }

    /*
     * Si la deuxième date choisie est avant
     * la date d'arrivée, elle devient la nouvelle arrivée.
     */
    if (date <= arrivalDate) {
      setArrivalDate(date);
      setDepartureDate(null);

      onDateRangeChange?.({
        arrival: formatDateForInput(date),
        departure: "",
      });

      return;
    }

    setDepartureDate(date);

    onDateRangeChange?.({
      arrival: formatDateForInput(arrivalDate),
      departure: formatDateForInput(date),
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
          aria-label={t(
            "booking.calendar.previousMonth",
          )}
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
                key={date.toISOString()}
                type="button"
                disabled={!isAvailable}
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
    </section>
  );
}