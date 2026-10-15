import { apiClient } from "../../api-client";

import type {
  AdminReviewsResponse,
  AdminReviewResponse,
  CreateReviewInput,
  UpdateReviewInput,
} from "../../types/admin/reviews.types";

const BASE_URL = "/admin/reviews";

export const adminReviewsApi = {
  getAll: (options?: { signal?: AbortSignal }) =>
    apiClient.get<AdminReviewsResponse>(BASE_URL, options),

  getById: (publicId: string, options?: { signal?: AbortSignal }) =>
    apiClient.get<AdminReviewResponse>(`${BASE_URL}/${publicId}`, options),

  create: (payload: CreateReviewInput) =>
    apiClient.post<AdminReviewResponse>(BASE_URL, payload),

  update: (publicId: string, payload: UpdateReviewInput) =>
    apiClient.patch<AdminReviewResponse>(`${BASE_URL}/${publicId}`, payload),

  remove: (publicId: string) =>
    apiClient.delete<void>(`${BASE_URL}/${publicId}`),
};
