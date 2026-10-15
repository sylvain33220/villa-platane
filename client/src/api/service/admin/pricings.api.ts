import { apiClient } from "../../api-client";

import type {
  AdminPricingListResponse,
  PricingPeriod,
  PricingRate,
  UpdatePricingPeriodInput,
  UpdatePricingRateInput,
} from "../../types/admin/pricings.types";

const BASE_URL = "/admin/pricings";

export const adminPricingsApi = {
  getAll: (options?: { signal?: AbortSignal }) =>
    apiClient.get<AdminPricingListResponse>(BASE_URL, options),

  getPeriodById: (periodId: number, options?: { signal?: AbortSignal }) =>
    apiClient.get<PricingPeriod>(`${BASE_URL}/${periodId}`, options),

  getRateById: (rateId: number, options?: { signal?: AbortSignal }) =>
    apiClient.get<PricingRate>(`${BASE_URL}/rates/${rateId}`, options),

  updatePeriod: (periodId: number, payload: UpdatePricingPeriodInput) =>
    apiClient.patch<PricingPeriod>(`${BASE_URL}/${periodId}`, payload),

  updateRate: (rateId: number, payload: UpdatePricingRateInput) =>
    apiClient.patch<PricingRate>(`${BASE_URL}/rates/${rateId}`, payload),
};
