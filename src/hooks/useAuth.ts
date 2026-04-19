import { useMemo } from "react";
import { useAuthStore } from "@/stores/authStore";
import type { User } from "@/types";

export function useAuth() {
  const user = useAuthStore((s) => s.user);
  const token = useAuthStore((s) => s.token);
  const role = useAuthStore((s) => s.role);
  const setAuth = useAuthStore((s) => s.setAuth);
  const logout = useAuthStore((s) => s.logout);

  return useMemo(
    () => ({
      user,
      token,
      role,
      login: async (access: string, refresh: string | null, profile: User) => setAuth(access, refresh, profile),
      logout,
    }),
    [user, token, role, setAuth, logout]
  );
}
