import { useEffect, useState } from "react";

import { adminReservationsApi } from "../../api/service/admin/reservations.api";
import type { Reservation } from "../../api/types/admin/reservations.types";
import AdminCalendar from "../../components/admin/calendar/AdminCalendar";
import ReservationDetails from "../../components/admin/reservations/ReservationDetails";
import type { ReservationStatus } from "../../api/types/admin/reservations.types";
import { toast } from "sonner";
import { ApiError } from "../../api/api.error";
import type { CreateAvailabilityBlockInput } from "../../api/types/admin/availability-blocks.types";
import { adminAvailabilityBlocksApi } from "../../api/service/admin/availability-blocks.api";
import AvailabilityBlockModal from "../../components/admin/calendar/AvailabilityBlockModal";

import type { AvailabilityBlock } from "../../api/types/admin/availability-blocks.types";
import { Plus } from "lucide-react";

export default function AdminCalendarPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [availabilityBlocks, setAvailabilityBlocks] = useState<
    AvailabilityBlock[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedReservation, setSelectedReservation] =
    useState<Reservation | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);

  const [editingBlock, setEditingBlock] = useState<AvailabilityBlock | null>(
    null,
  );

  const [blockInitialDate, setBlockInitialDate] = useState<
    string | undefined
  >();

  const [isBlockSaving, setIsBlockSaving] = useState(false);
  const openCreateBlock = (date?: string) => {
    setEditingBlock(null);
    setBlockInitialDate(date);
    setIsBlockModalOpen(true);
  };

  const openEditBlock = (block: AvailabilityBlock) => {
    setEditingBlock(block);
    setBlockInitialDate(undefined);
    setIsBlockModalOpen(true);
  };

  const closeBlockModal = () => {
    if (isBlockSaving) return;

    setIsBlockModalOpen(false);
    setEditingBlock(null);
  };

  const showBlockError = (error: unknown) => {
    if (error instanceof ApiError) {
      if (error.statusCode === 409) {
        toast.error(
          error.message === "The selected period contains a confirmed booking"
            ? "These dates contain a confirmed booking."
            : "These dates overlap another blocked period.",
          { duration: 6000 },
        );
        return;
      }

      if (error.statusCode === 400) {
        toast.error(error.message);
        return;
      }
    }

    toast.error("Unable to save the blocked period.");
  };

  const handleSaveBlock = async (
    payload: CreateAvailabilityBlockInput,
  ): Promise<void> => {
    if (isBlockSaving) return;

    setIsBlockSaving(true);

    try {
      if (editingBlock) {
        const response = await adminAvailabilityBlocksApi.update(
          editingBlock.id,
          payload,
        );

        const updatedBlock = response.data.availabilityBlock;

        setAvailabilityBlocks((previous) =>
          previous.map((block) =>
            block.id === updatedBlock.id ? updatedBlock : block,
          ),
        );

        toast.success("Blocked period updated.");
      } else {
        const response = await adminAvailabilityBlocksApi.create(payload);

        const createdBlock = response.data.availabilityBlock;

        setAvailabilityBlocks((previous) => [...previous, createdBlock]);

        toast.success("Dates blocked successfully.");
      }

      setIsBlockModalOpen(false);
      setEditingBlock(null);
    } catch (error) {
      showBlockError(error);
    } finally {
      setIsBlockSaving(false);
    }
  };

  const handleDeleteBlock = async (id: number) => {
    if (isBlockSaving) return;

    setIsBlockSaving(true);

    try {
      await adminAvailabilityBlocksApi.remove(id);

      setAvailabilityBlocks((previous) =>
        previous.filter((block) => block.id !== id),
      );

      toast.success("Blocked period deleted.");

      setIsBlockModalOpen(false);
      setEditingBlock(null);
    } catch (error) {
      showBlockError(error);
    } finally {
      setIsBlockSaving(false);
    }
  };
  const handleChangeStatus = async (
    status: ReservationStatus,
  ): Promise<void> => {
    if (!selectedReservation || isSaving) return;

    try {
      setIsSaving(true);

      const response = await adminReservationsApi.update(
        selectedReservation.publicId,
        { status },
      );

      const updatedReservation = response.data.reservation;

      // Actualiser immédiatement les réservations
      // affichées dans le calendrier
      setReservations((previous) =>
        previous.map((reservation) =>
          reservation.publicId === updatedReservation.publicId
            ? updatedReservation
            : reservation,
        ),
      );

      // Actualiser la modale avec les nouvelles données
      setSelectedReservation(updatedReservation);

      toast.success(
        status === "confirmed"
          ? "Booking confirmed successfully."
          : "Booking cancelled successfully.",
      );
    } catch (error) {
      if (error instanceof ApiError) {
        if (
          error.statusCode === 409 &&
          error.message === "The selected period is already reserved"
        ) {
          toast.error(
            "These dates are already booked. This reservation cannot be confirmed.",
            {
              id: "reservation-conflict",
              duration: 6000,
            },
          );
          return;
        }

        if (
          error.statusCode === 409 &&
          error.message === "The selected period is blocked"
        ) {
          toast.error(
            "These dates are blocked. Please remove the calendar block before confirming this booking.",
            {
              id: "reservation-blocked",
              duration: 6000,
            },
          );
          return;
        }

        toast.error(error.message, {
          id: "reservation-update-error",
          duration: 6000,
        });

        return;
      }

      console.error("Calendar reservation update error:", error);

      toast.error("Unable to update this booking. Please try again.", {
        id: "reservation-update-error",
      });
    } finally {
      setIsSaving(false);
    }
  };
  useEffect(() => {
    const controller = new AbortController();

    const loadCalendarData = async () => {
      try {
        const [reservationsResponse, blocksResponse] = await Promise.all([
          adminReservationsApi.getAll({
            signal: controller.signal,
          }),
          adminAvailabilityBlocksApi.getAll({
            signal: controller.signal,
          }),
        ]);

        if (controller.signal.aborted) return;

        setReservations(reservationsResponse.data.reservations);

        setAvailabilityBlocks(blocksResponse.data.availabilityBlocks);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Calendar loading error:", error);
          setError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    void loadCalendarData();

    return () => controller.abort();
  }, []);

  if (loading) {
    return <p>Loading calendar...</p>;
  }

  if (error) {
    return <p role="alert">Unable to load bookings.</p>;
  }

  return (
    <>
      <button
        type="button"
        className="admin-calendar__create-button"
        onClick={() => openCreateBlock()}
      >
        <Plus size={18} />
        Block dates
      </button>

      <AdminCalendar
        reservations={reservations}
        availabilityBlocks={availabilityBlocks}
        onViewReservation={setSelectedReservation}
        onEditBlock={openEditBlock}
        onCreateBlock={openCreateBlock}
      />

      {selectedReservation && (
        <ReservationDetails
          reservation={selectedReservation}
          isSaving={isSaving}
          onClose={() => setSelectedReservation(null)}
          onChangeStatus={handleChangeStatus}
        />
      )}

      {isBlockModalOpen && (
        <AvailabilityBlockModal
          key={editingBlock?.id ?? `new-${blockInitialDate ?? "empty"}`}
          block={editingBlock}
          initialDate={blockInitialDate}
          isSaving={isBlockSaving}
          onClose={closeBlockModal}
          onSave={handleSaveBlock}
          onDelete={handleDeleteBlock}
        />
      )}
    </>
  );
}
