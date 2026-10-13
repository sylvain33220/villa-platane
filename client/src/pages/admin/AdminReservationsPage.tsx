import { useCallback, useEffect, useMemo, useState } from "react";
import { Search, RefreshCw } from "lucide-react";
import { toast } from "sonner";

import { adminReservationsApi } from "../../api/service/admin/reservations.api";

import type {
  Reservation,
  ReservationStatus,
} from "../../api/types/admin/reservations.types";

import ReservationCard from "../../components/admin/reservations/ReservationCard";
import ReservationDetails from "../../components/admin/reservations/ReservationDetails";

import "../../styles/AdminReservationsPage.css";

const filters: {
  label: string;
  value: ReservationStatus;
}[] = [
  { label: "Pending", value: "pending" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Cancelled", value: "cancelled" },
];

export default function AdminReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [activeFilter, setActiveFilter] =
    useState<ReservationStatus>("pending");

  const [search, setSearch] = useState("");
  const [selectedReservation, setSelectedReservation] =
    useState<Reservation | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadReservations = useCallback(
    async (signal?: AbortSignal) => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await adminReservationsApi.getAll({
          signal,
        });

        if (signal?.aborted) return;

        setReservations(response.data.reservations);
      } catch {
        if (signal?.aborted) return;

        setError("Unable to load bookings.");
      } finally {
        if (!signal?.aborted) {
          setIsLoading(false);
        }
      }
    },
    [],
  );
  useEffect(() => {
    const controller = new AbortController();

    setTimeout(() => {
      void loadReservations(controller.signal);
    }, 0);

    return () => {
      controller.abort();
    };
  }, [loadReservations]);

  const counts = useMemo(
    () => ({
      pending: reservations.filter(
        (reservation) => reservation.status === "pending",
      ).length,

      confirmed: reservations.filter(
        (reservation) => reservation.status === "confirmed",
      ).length,

      cancelled: reservations.filter(
        (reservation) => reservation.status === "cancelled",
      ).length,
    }),
    [reservations],
  );

  const filteredReservations = useMemo(() => {
    const query = search.trim().toLowerCase();

    return reservations
      .filter(
        (reservation) =>
          reservation.status === activeFilter,
      )
      .filter((reservation) => {
        if (!query) return true;

        return [
          reservation.guestFirstName,
          reservation.guestLastName,
          reservation.guestEmail,
          reservation.publicId,
        ]
          .some((value) =>
            value.toLowerCase().includes(query),
          );
      })
      .sort((b ,a) => {
        if (activeFilter === "pending") {
          return a.createdAt.localeCompare(a.createdAt);
        }

        return a.startDate.localeCompare(b.startDate);
      });
  }, [reservations, activeFilter, search]);

  const handleChangeStatus = async (
    status: ReservationStatus,
  ) => {
    if (!selectedReservation || isSaving) return;

    setIsSaving(true);

    try {
      const response = await adminReservationsApi.update(
        selectedReservation.publicId,
        { status },
      );
      const updatedReservation = response.data.reservation;
      setReservations((current) =>
        current.map((reservation) =>
          reservation.publicId === updatedReservation.publicId
            ? updatedReservation
            : reservation,
        ),
      );
      await loadReservations();
      setSelectedReservation(null);

      toast.success(
        status === "confirmed"
          ? "Booking confirmed successfully."
          : "Booking cancelled successfully.",
      );
    } catch {
      toast.error(
        "Unable to update this booking. Please check availability and try again.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="admin-reservations">
      <header className="admin-reservations__header">
        <div>
          <h1>Bookings</h1>
          <p>
            View and manage Villa Platane reservations.
          </p>
        </div>

        <button
          type="button"
          className="reservation-button"
          onClick={() => void loadReservations()}
          disabled={isLoading || isSaving}
        >
          <RefreshCw size={18} />
          Refresh
        </button>
      </header>

      <div
        className="admin-reservations__filters"
        role="group"
        aria-label="Filter bookings by status"
      >
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            className={
              activeFilter === filter.value
                ? "is-active"
                : ""
            }
            onClick={() => setActiveFilter(filter.value)}
            aria-pressed={activeFilter === filter.value}
          >
            {filter.label}
            <span>{counts[filter.value]}</span>
          </button>
        ))}
      </div>

      <div className="admin-reservations__toolbar">
        <div className="admin-reservations__search">
          <Search size={19} aria-hidden="true" />

          <input
            type="search"
            placeholder="Search by guest name or email..."
            aria-label="Search bookings"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />
        </div>
      </div>

      {isLoading && (
        <p role="status">Loading bookings...</p>
      )}

      {!isLoading && error && (
        <div className="admin-reservations__empty" role="alert">
          <p>{error}</p>

          <button
            type="button"
            className="reservation-button"
            onClick={() => void loadReservations()}
          >
            Try again
          </button>
        </div>
      )}

      {!isLoading && !error && (
        <>
          <p className="admin-reservations__count">
            {filteredReservations.length} booking(s)
          </p>

          {filteredReservations.length === 0 ? (
            <div className="admin-reservations__empty">
              <p>No bookings found.</p>
            </div>
          ) : (
            <div className="admin-reservations__grid">
              {filteredReservations.map((reservation) => (
                <ReservationCard
                  key={reservation.publicId}
                  reservation={reservation}
                  onView={setSelectedReservation}
                />
              ))}
            </div>
          )}
        </>
      )}

      {selectedReservation && (
        <ReservationDetails
          key={selectedReservation.publicId}
          reservation={selectedReservation}
          isSaving={isSaving}
          onClose={() => {
            if (!isSaving) {
              setSelectedReservation(null);
            }
          }}
          onChangeStatus={handleChangeStatus}
        />
      )}
    </div>
  );
}