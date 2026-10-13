import { CalendarDays, Users, Eye } from "lucide-react";

import type {
  Reservation,
} from "../../../api/types/admin/reservations.types";

import ReservationStatusBadge from "./ReservationStatusBadge";
import { formatReservationAmount } from "../../../utils/reservation-format";
interface Props {
  reservation: Reservation;
  onView: (reservation: Reservation) => void;
}

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));


export default function ReservationCard({
  reservation,
  onView,
}: Props) {
  console.log("reservation reservationsCard", reservation);
  const guestName =
    `${reservation.guestFirstName} ${reservation.guestLastName}`;

  return (
    <article className="reservation-card">
      <div className="reservation-card__top">
        <div>
          <h3>{guestName}</h3>
          <p>{reservation.guestEmail}</p>
        </div>

        <ReservationStatusBadge
          status={reservation.status}
        />
      </div>

      <div className="reservation-card__details">
        <div>
          <CalendarDays size={18} />
          <span>
            {formatDate(reservation.startDate)}
            {" – "}
            {formatDate(reservation.endDate)}
          </span>
        </div>

        <div>
          <Users size={18} />
          <span>
            {reservation.adults} adults
            {reservation.children > 0 &&
              ` · ${reservation.children} children`}
          </span>
        </div>
      </div>

      <div className="reservation-card__footer">
        <strong>
          {formatReservationAmount(
            reservation.totalAmount,
            reservation.currency,
          )}
        </strong>

        <button
          type="button"
          onClick={() => onView(reservation)}
        >
          <Eye size={18} />
          View details
        </button>
      </div>
    </article>
  );
}