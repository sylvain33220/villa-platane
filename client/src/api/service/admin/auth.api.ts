// src/services/admin/auth.api.ts

import { apiClient } from "../../api-client";

export interface AdminUser {
  publicId: string;
  email: string;
  role: "admin";
}

export interface LoginCredentials {
  email: string;
  password: string;
}

interface AuthResponse {
  user: AdminUser;
}

export const adminAuthApi = {
  login: (credentials: LoginCredentials) =>
    apiClient.post<AuthResponse>("/admin/auth/login", credentials),

  me: () =>
    apiClient.get<AuthResponse>("/admin/auth/me"),

  logout: () =>
    apiClient.post<void>("/admin/auth/logout"),
};