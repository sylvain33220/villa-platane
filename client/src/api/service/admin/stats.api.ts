import { apiClient } from "../../api-client";

import type {
  AdminStatsResponse,
} from "../../types/admin/stats.types";

export const adminStatsApi = {
  get: (options?: { signal?: AbortSignal }) =>
    apiClient.get<AdminStatsResponse>(
      "/admin/stats",
      options,
    ),
};