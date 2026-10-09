import { apiClient } from "../api-client";

import type {
  AvailabilityResponse,
} from "../types/availability.types";

export const availabilityApi = {
  getAll: (options?: { signal?: AbortSignal }) =>
    apiClient.get<AvailabilityResponse>(
      "/public/availability",
      options,
    ),
};