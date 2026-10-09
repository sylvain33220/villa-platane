import { apiClient } from "../api-client";

import type {
  CreateReviewPayload,
  ReviewsListResponse,
} from "../types/reviews.types";

export const reviewsApi = {
  getAll: (options?: { signal?: AbortSignal }) =>
    apiClient.get<ReviewsListResponse>(
      "/public/reviews",
      options,
    ),

  create: (payload: CreateReviewPayload) =>
    apiClient.post<unknown>(
      "/public/reviews",
      payload,
    ),
};