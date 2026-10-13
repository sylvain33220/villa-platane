import { apiClient } from "../api-client";

import type {
  CreateReservationPayload,
  CreateReservationResponse,
  ReservationQuoteInput,
  ReservationQuoteResponse,
} from "../types/reservations.types";

export const reservationsApi = {
  create: (payload: CreateReservationPayload) =>
    apiClient.post<CreateReservationResponse>(
      "/public/reservations",
      payload,
    ),
    getQuote: (payload: ReservationQuoteInput) =>
  apiClient.post<ReservationQuoteResponse>(
    "/public/reservations/quote",
    payload,
  ),
};