import { useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Plus,
} from "lucide-react";

import type { Reservation } from "../../../api/types/admin/reservations.types";
import {
  // formatCalendarDate,
  getCalendarDays,
} from "../../../utils/calendar";
import type { AvailabilityBlock } from "../../../api/types/admin/availability-blocks.types";
import "../../../styles/admin-calendar.css";

interface AdminCalendarProps {
  reservations: Reservation[];
  availabilityBlocks: AvailabilityBlock[];
  onViewReservation: (reservation: Reservation) => void;
  onEditBlock: (block: AvailabilityBlock) => void;
  onCreateBlock: (date: string) => void;
}

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function AdminCalendar({
  reservations,
  availabilityBlocks,
  onViewReservation,
  onEditBlock,
  onCreateBlock,
}: AdminCalendarProps) {
  const [displayedDate, setDisplayedDate] = useState(() => {
    const today = new Date();

    return new Date(today.getFullYear(), today.getMonth(), 1);
  });

  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  const days = useMemo(
    () =>
      getCalendarDays(displayedDate.getFullYear(), displayedDate.getMonth()),
    [displayedDate],
  );

  const monthLabel = new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
  }).format(displayedDate);

  const activeReservations = useMemo(
    () =>
      reservations.filter(
        (reservation) =>
          reservation.status === "confirmed" ||
          reservation.status === "pending",
      ),
    [reservations],
  );

  const getReservationsForDay = (dateKey: string) =>
    activeReservations.filter(
      (reservation) =>
        reservation.startDate.slice(0, 10) <= dateKey &&
        reservation.endDate.slice(0, 10) > dateKey,
    );

  const selectedReservations = selectedDay
    ? getReservationsForDay(selectedDay)
    : [];
  const getBlocksForDay = (dateKey: string) =>
    availabilityBlocks.filter(
      (block) =>
        block.startDate.slice(0, 10) <= dateKey &&
        block.endDate.slice(0, 10) > dateKey,
    );

  const selectedBlocks = selectedDay ? getBlocksForDay(selectedDay) : [];

  const changeMonth = (offset: number) => {
    setDisplayedDate(
      (previous) =>
        new Date(previous.getFullYear(), previous.getMonth() + offset, 1),
    );

    setSelectedDay(null);
  };

  return (
    <section className="admin-calendar">
      <header className="admin-calendar__header">
        <div>
          <h2>
            <CalendarDays size={20} />
            Booking calendar
          </h2>

          <p>View confirmed bookings and pending enquiries.</p>
        </div>

        <div className="admin-calendar__navigation">
          <button
            type="button"
            onClick={() => changeMonth(-1)}
            aria-label="Previous month"
          >
            <ChevronLeft size={20} />
          </button>

          <strong>{monthLabel}</strong>

          <button
            type="button"
            onClick={() => changeMonth(1)}
            aria-label="Next month"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </header>

      <div className="admin-calendar__legend">
        <span>
          <i className="admin-calendar__dot admin-calendar__dot--confirmed" />
          Confirmed
        </span>

        <span>
          <i className="admin-calendar__dot admin-calendar__dot--pending" />
          Pending
        </span>
        <span>
          <i className="admin-calendar__dot admin-calendar__dot--blocked" />
          Blocked
        </span>
      </div>

      <div className="admin-calendar__weekdays">
        {WEEK_DAYS.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>

      <div className="admin-calendar__grid">
        {days.map(({ dateKey, date, isCurrentMonth }) => {
          const dayReservations = isCurrentMonth
            ? getReservationsForDay(dateKey)
            : [];

          const hasConfirmed = dayReservations.some(
            (reservation) => reservation.status === "confirmed",
          );

          const hasPending = dayReservations.some(
            (reservation) => reservation.status === "pending",
          );
          const dayBlocks = isCurrentMonth ? getBlocksForDay(dateKey) : [];

          const hasBlocked = dayBlocks.length > 0;

          const isSelected = selectedDay === dateKey;

          return (
            <button
              key={dateKey}
              type="button"
              disabled={!isCurrentMonth}
              onClick={() => setSelectedDay(dateKey)}
              aria-pressed={isSelected}
              aria-label={`${dateKey}, ${dayReservations.length} bookings, ${dayBlocks.length} blocked periods`}
              className={[
                "admin-calendar__day",
                !isCurrentMonth ? "admin-calendar__day--outside" : "",
                hasConfirmed ? "admin-calendar__day--confirmed" : "",
                hasPending ? "admin-calendar__day--pending" : "",
                isSelected ? "admin-calendar__day--selected" : "",
                hasBlocked ? "admin-calendar__day--blocked" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <span className="admin-calendar__day-number">
                {date.getDate()}
              </span>

              <span className="admin-calendar__day-events">
                {hasConfirmed && (
                  <span
                    className="admin-calendar__event admin-calendar__event--confirmed"
                    title="Confirmed booking"
                  />
                )}

                {hasPending && (
                  <span
                    className="admin-calendar__event admin-calendar__event--pending"
                    title="Pending enquiry"
                  />
                )}
                {hasBlocked && (
                  <span
                    className="admin-calendar__event admin-calendar__event--blocked"
                    title="Blocked period"
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>

      {selectedDay && (
        <div className="admin-calendar__details">
          <h3>
            {new Intl.DateTimeFormat("en-GB", {
              dateStyle: "long",
              timeZone: "UTC",
            }).format(new Date(`${selectedDay}T12:00:00Z`))}
          </h3>

          {selectedReservations.length === 0 && selectedBlocks.length === 0 ? (
            <div className="admin-calendar__empty-day">
              <p>No bookings or blocked periods for this date.</p>

              <button
                type="button"
                className="admin-calendar__create-button"
                onClick={() => {
                  if (selectedDay) {
                    onCreateBlock(selectedDay);
                  }
                }}
              >
                <Plus size={16} />
                Block dates from this day
              </button>
            </div>
          ) : (
            <div className="admin-calendar__booking-list">
              {selectedReservations.map((reservation) => (
                <button
                  key={reservation.publicId}
                  type="button"
                  className="admin-calendar__booking"
                  onClick={() => onViewReservation(reservation)}
                >
                  <strong>
                    {reservation.guestFirstName} {reservation.guestLastName}
                  </strong>

                  <span>
                    {reservation.startDate.slice(0, 10)}
                    {" → "}
                    {reservation.endDate.slice(0, 10)}
                  </span>

                  <span
                    className={`admin-calendar__booking-status admin-calendar__booking-status--${reservation.status}`}
                  >
                    {reservation.status}
                  </span>
                </button>
              ))}
            </div>
          )}
          {selectedBlocks.length > 0 && (
            <div className="admin-calendar__blocks">
              <h4>Blocked periods</h4>

              {selectedBlocks.map((block) => (
                <button
                  key={block.id}
                  type="button"
                  className="admin-calendar__block"
                  onClick={() => onEditBlock(block)}
                >
                  <div>
                    <strong>{block.label || "Unavailable"}</strong>

                    <p>
                      {block.startDate.slice(0, 10)}
                      {" → "}
                      {block.endDate.slice(0, 10)}
                    </p>

                    {block.notes && (
                      <p className="admin-calendar__block-notes">
                        {block.notes}
                      </p>
                    )}
                  </div>

                  <span className="admin-calendar__block-edit">
                    <Pencil size={16} />
                    Edit
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
