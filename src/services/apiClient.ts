import axios from "axios";
import Constants from "expo-constants";
import Toast from "react-native-toast-message";
import { useAuthStore } from "@/stores/authStore";
import { navigateToAuth } from "@/navigation/navigationService";

const baseURL =
  process.env.EXPO_PUBLIC_API_URL ||
  Constants.expoConfig?.extra?.apiUrl ||
  "http://192.168.0.100:8000";

export const apiClient = axios.create({
  baseURL: `${baseURL.replace(/\/$/, "")}/api`,
  timeout: 30000,
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (res) => res,
  async (error) => {
    const status = error.response?.status;
    const detail = error.response?.data?.detail as string | undefined;

    if (status === 401) {
      await useAuthStore.getState().logout();
      navigateToAuth();
      Toast.show({ type: "error", text1: "Session expired" });
      return Promise.reject(error);
    }

    if (status === 403) {
      Toast.show({ type: "error", text1: "Ruxsat yo'q" });
      return Promise.reject(error);
    }

    if (error.code === "ECONNABORTED" || !error.response) {
      Toast.show({ type: "error", text1: "Server bilan aloqa yo'q" });
      return Promise.reject(error);
    }

    if (detail) {
      Toast.show({ type: "error", text1: detail });
    } else if (error.message) {
      Toast.show({ type: "error", text1: error.message });
    }

    return Promise.reject(error);
  }
);
