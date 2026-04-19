import "react-native-gesture-handler";
import "./global.css";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import * as Notifications from "expo-notifications";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import Toast, { BaseToast, ErrorToast } from "react-native-toast-message";
import { AppNavigator } from "./src/navigation/AppNavigator";
import { initI18n } from "./src/i18n";
import { registerForPushNotificationsAsync } from "./src/services/NotificationService";
import { useNotificationStore } from "./src/stores/notificationStore";
import { useAuthStore } from "./src/stores/authStore";

const toastConfig = {
  success: (props: any) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: "#F97316", borderLeftWidth: 5 }}
      text1Style={{ color: "#1E3A5F", fontWeight: "700" }}
    />
  ),
  error: (props: any) => (
    <ErrorToast
      {...props}
      style={{ borderLeftColor: "#DC2626", borderLeftWidth: 5 }}
      text1Style={{ color: "#7F1D1D", fontWeight: "700" }}
    />
  ),
};

export default function App() {
  const [ready, setReady] = useState(false);
  const bootstrapAuth = useAuthStore((s) => s.bootstrapAuth);
  const appendNotification = useNotificationStore((s) => s.appendNotification);

  useEffect(() => {
    let mounted = true;

    const withTimeout = async <T,>(task: Promise<T>, ms: number): Promise<T | null> => {
      return new Promise((resolve) => {
        const timer = setTimeout(() => resolve(null), ms);
        task
          .then((value) => resolve(value))
          .catch(() => resolve(null))
          .finally(() => clearTimeout(timer));
      });
    };

    (async () => {
      try {
        await withTimeout(initI18n(), 4000);
        await withTimeout(bootstrapAuth(), 6000);
        // Push registration can hang/partially fail in Expo Go; never block app boot on it.
        await withTimeout(registerForPushNotificationsAsync(), 5000);
      } finally {
        if (mounted) {
          setReady(true);
        }
      }
    })();

    return () => {
      mounted = false;
    };
  }, [bootstrapAuth]);

  useEffect(() => {
    const sub = Notifications.addNotificationReceivedListener((event) => {
      const content = event.request.content;
      appendNotification({
        id: String(Date.now()),
        type: "system",
        title: String(content.title || "Notification"),
        body: String(content.body || ""),
        read: false,
        created_at: new Date().toISOString(),
      });
    });
    return () => {
      sub.remove();
    };
  }, [appendNotification]);

  if (!ready) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator color="#F97316" size="large" />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="light" backgroundColor="#F97316" />
        <AppNavigator />
        <Toast config={toastConfig} />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
