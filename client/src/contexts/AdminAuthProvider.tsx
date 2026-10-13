import {
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { AdminAuthContext } from "./AdminAuthContext";

import {
  adminAuthApi,
  type AdminUser,
  type LoginCredentials,
} from "../api/service/admin/auth.api";

interface AdminAuthProviderProps {
  children: ReactNode;
}

export default function AdminAuthProvider({
  children,
}: AdminAuthProviderProps) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function checkSession() {
      try {
        const result = await adminAuthApi.me();

        if (active) {
          setUser(
            result.user.role === "admin"
              ? result.user
              : null,
          );
        }
      } catch {
        if (active) {
          setUser(null);
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void checkSession();

    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      const result = await adminAuthApi.login(credentials);

     if (result.user.role !== "admin") {
        throw new Error("Administrator access required");
      }

      setUser(result.user);
    },
    [],
  );

  const logout = useCallback(async () => {
    await adminAuthApi.logout();
    setUser(null);
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}