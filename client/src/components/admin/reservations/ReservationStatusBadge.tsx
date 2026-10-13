import type {
  ReservationStatus,
} from "../../../api/types/admin/reservations.types";

const statusLabels: Record<ReservationStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  cancelled: "Cancelled",
};

interface Props {
  status: ReservationStatus;
}

export default function ReservationStatusBadge({
  status,
}: Props) {
  return (
    <span
      className={`reservation-status reservation-status--${status}`}
    >
      {statusLabels[status]}
    </span>
  );
}