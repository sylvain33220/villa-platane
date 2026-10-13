import { apiClient } from "../../api-client";

import type {
  ReservationsResponse,
  ReservationResponse,
  CreateReservationInput,
  UpdateReservationInput,
} from "../../types/admin/reservations.types";

const BASE_URL = "/admin/reservations";

export const adminReservationsApi = {
  getAll: (options?: { signal?: AbortSignal }) =>
    apiClient.get<ReservationsResponse>(
      BASE_URL,
      options,
    ),

  getById: (
    publicId: string,
    options?: { signal?: AbortSignal },
  ) =>
    apiClient.get<ReservationResponse>(
      `${BASE_URL}/${encodeURIComponent(publicId)}`,
      options,
    ),

  create: (payload: CreateReservationInput) =>
    apiClient.post<ReservationResponse>(
      BASE_URL,
      payload,
    ),

  update: (
    publicId: string,
    payload: UpdateReservationInput,
  ) =>
    apiClient.patch<ReservationResponse>(
      `${BASE_URL}/${encodeURIComponent(publicId)}`,
      payload,
    ),

  remove: (publicId: string) =>
    apiClient.delete<void>(
      `${BASE_URL}/${encodeURIComponent(publicId)}`,
    ),
};