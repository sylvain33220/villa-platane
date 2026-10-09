export type ReservationStatus =
  | "pending"
  | "confirmed"
  | "cancelled";

export interface PublicReservation {
  publicId: string;
  startDate: string;
  endDate: string;
  status: ReservationStatus;
  language: string;
}

export interface CreateReservationResponse {
  status: "success";
  data: {
    reservation: PublicReservation;
  };
}

export interface CreateReservationPayload {
  startDate: string;
  endDate: string;
  guestFirstName: string;
  guestLastName: string;
  guestEmail: string;
  guestPhone?: string | null;
  adults: number;
  children: number;
  notes?: string | null;
  language: "fr" | "en";
}