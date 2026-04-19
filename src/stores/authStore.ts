import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import Constants from "expo-constants";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { User, UserRole } from "@/types";

interface AuthState {
  token: string | null;
  refreshToken: string | null;
  user: User | null;
  role: UserRole | null;
  setAuth: (accessToken: string, refreshToken: string | null, user: User) => Promise<void>;
  bootstrapAuth: () => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      refreshToken: null,
      user: null,
      role: null,
      setAuth: async (accessToken, refreshToken, user) => {
        await AsyncStorage.multiSet([
          ["accessToken", accessToken],
          ["refreshToken", refreshToken ?? ""],
        ]);
        set({ token: accessToken, refreshToken: refreshToken ?? null, user, role: user.role });
      },
      bootstrapAuth: async () => {
        try {
          const accessToken = await AsyncStorage.getItem("accessToken");
          if (!accessToken) {
            set({ token: null, refreshToken: null, user: null, role: null });
            return;
          }
          set({ token: accessToken });
          const baseUrl =
            process.env.EXPO_PUBLIC_API_URL ||
            Constants.expoConfig?.extra?.apiUrl ||
            "http://127.0.0.1:8000";
          const { data } = await axios.get<User>(`${baseUrl.replace(/\/$/, "")}/api/profile/`, {
            headers: { Authorization: `Bearer ${accessToken}` },
          });
          set({ user: data, role: data.role });
        } catch {
          await AsyncStorage.multiRemove(["accessToken", "refreshToken"]);
          set({ token: null, refreshToken: null, user: null, role: null });
        }
      },
      logout: async () => {
        try {
          await AsyncStorage.multiRemove(["accessToken", "refreshToken", "auth-storage"]);
        } catch {
          /* noop */
        }
        set({ token: null, refreshToken: null, user: null, role: null });
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({
        token: s.token,
        refreshToken: s.refreshToken,
        user: s.user,
        role: s.role,
      }),
    }
  )
);
