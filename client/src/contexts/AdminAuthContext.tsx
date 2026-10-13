import { createContext } from "react";

import type {
  AdminUser,
  LoginCredentials,
} from "../api/service/admin/auth.api";

export interface AdminAuthContextValue {
  user: AdminUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
}

export const AdminAuthContext = createContext<
  AdminAuthContextValue | undefined
>(undefined);