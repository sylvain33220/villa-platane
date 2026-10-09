import { ApiError } from "./api.error";
import type {
  // ApiSuccess,
  ApiErrorResponse,
} from "./api.types";

const API_URL = import.meta.env.VITE_API_URL as string | undefined;

if (!API_URL) {
  throw new Error("VITE_API_URL is not configured");
}

type ApiRequestOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
};

async function request<T>(
  endpoint: string,
  options: ApiRequestOptions = {},
): Promise<T> {
   if (!API_URL) {
    throw new ApiError(
      "API is not configured",
      503,
    );
  }
  const { body, headers, ...rest } = options;

  const response = await fetch(
    `${API_URL.replace(/\/$/, "")}/${endpoint.replace(/^\//, "")}`,
    {
      ...rest,
      headers: {
        ...(body !== undefined
          ? { "Content-Type": "application/json" }
          : {}),
        ...headers,
      },
      credentials: "include",
      body:
        body !== undefined
          ? JSON.stringify(body)
          : undefined,
    },
  );

  if (!response.ok) {
    const errorData: ApiErrorResponse | null =
      await response.json().catch(() => null);

    throw new ApiError(
      errorData?.message ?? "An unexpected error occurred",
      response.status,
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const result = await response.json();

console.log("RAW API RESPONSE:", result);

return result as T;
}

export const apiClient = {
  get: <T>(endpoint: string, options?: ApiRequestOptions) =>
    request<T>(endpoint, {
      ...options,
      method: "GET",
    }),

  post: <T>(
    endpoint: string,
    body?: unknown,
    options?: ApiRequestOptions,
  ) =>
    request<T>(endpoint, {
      ...options,
      method: "POST",
      body,
    }),

  patch: <T>(
    endpoint: string,
    body?: unknown,
    options?: ApiRequestOptions,
  ) =>
    request<T>(endpoint, {
      ...options,
      method: "PATCH",
      body,
    }),

  delete: <T>(endpoint: string, options?: ApiRequestOptions) =>
    request<T>(endpoint, {
      ...options,
      method: "DELETE",
    }),
};
console.log("apiClient", apiClient);