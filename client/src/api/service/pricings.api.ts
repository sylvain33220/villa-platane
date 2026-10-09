import { apiClient } from "../api-client";

import type {
  PricingListResponse,
} from "../types/pricings.types";

export const pricingsApi = {
  getAll: (options?: { signal?: AbortSignal }) =>
    apiClient.get<PricingListResponse>(
      "/public/pricings",
      options,
    ),
};
