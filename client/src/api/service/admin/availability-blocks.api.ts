import { apiClient } from "../../api-client";

import type {
  AvailabilityBlocksResponse,
  AvailabilityBlockResponse,
  CreateAvailabilityBlockInput,
  UpdateAvailabilityBlockInput,
} from "../../types/admin/availability-blocks.types";

const BASE_URL = "/admin/availability-blocks";

export const adminAvailabilityBlocksApi = {
  getAll: (options?: { signal?: AbortSignal }) =>
    apiClient.get<AvailabilityBlocksResponse>(BASE_URL, options),

  getById: (id: number, options?: { signal?: AbortSignal }) =>
    apiClient.get<AvailabilityBlockResponse>(`${BASE_URL}/${id}`, options),

  create: (payload: CreateAvailabilityBlockInput) =>
    apiClient.post<AvailabilityBlockResponse>(BASE_URL, payload),

  update: (id: number, payload: UpdateAvailabilityBlockInput) =>
    apiClient.patch<AvailabilityBlockResponse>(`${BASE_URL}/${id}`, payload),

  remove: (id: number) => apiClient.delete<void>(`${BASE_URL}/${id}`),
};
