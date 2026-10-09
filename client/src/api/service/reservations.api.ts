import { apiClient } from "../api-client";

import type {
  CreateReservationPayload,
  CreateReservationResponse,
} from "../types/reservations.types";

export const reservationsApi = {
  create: (payload: CreateReservationPayload) =>
    apiClient.post<CreateReservationResponse>(
      "/public/reservations",
      payload,
    ),
};