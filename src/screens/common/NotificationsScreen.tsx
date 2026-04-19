import { useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { FlatList, Text, View } from "react-native";
import { NotificationRow } from "@/components/NotificationRow";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { apiClient } from "@/services/apiClient";
import { useNotificationStore } from "@/stores/notificationStore";

export function NotificationsScreen() {
  const { t } = useTranslation();
  const items = useNotificationStore((s) => s.items);
  const setNotifications = useNotificationStore((s) => s.setNotifications);
  const markAllReadLocal = useNotificationStore((s) => s.markAllRead);

  const load = useCallback(async () => {
    try {
      const { data } = await apiClient.get("/notifications/");
      setNotifications(data);
    } catch {
      setNotifications([]);
    }
  }, [setNotifications]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const markAllRead = async () => {
    await apiClient.patch("/notifications/read/");
    markAllReadLocal();
  };

  return (
    <FlatList
      className="flex-1 bg-white"
      data={items}
      keyExtractor={(i) => i.id}
      ListHeaderComponent={
        <View className="p-4 border-b border-gray-100 flex-row items-center justify-between">
          <Text className="text-xl font-bold text-brand-navy">{t("notifications.title")}</Text>
          <View className="w-36">
            <PrimaryButton
              title={t("notifications.markAll")}
              variant="outline"
              onPress={markAllRead}
            />
          </View>
        </View>
      }
      renderItem={({ item }) => <NotificationRow n={item} />}
      ListEmptyComponent={<Text className="text-center text-gray-500 mt-10">{t("notifications.empty")}</Text>}
    />
  );
}
