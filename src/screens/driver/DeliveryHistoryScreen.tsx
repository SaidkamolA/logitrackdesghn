import { useTranslation } from "react-i18next";
import { useCallback, useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { apiClient } from "@/services/apiClient";
import { extractList } from "@/utils/api";
import type { Order } from "@/types";

export function DeliveryHistoryScreen() {
  const { t } = useTranslation();
  const [history, setHistory] = useState<Order[]>([]);

  const load = useCallback(async () => {
    try {
      const { data } = await apiClient.get("/order/", {
        params: { driver: "me", status: "delivered" },
      });
      setHistory(extractList<Order>(data));
    } catch {
      setHistory([]);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <FlatList
      className="flex-1 bg-gray-50"
      data={history}
      keyExtractor={(i) => i.id}
      contentContainerStyle={{ padding: 16 }}
      ListEmptyComponent={<Text className="text-center text-gray-500 mt-10">{t("notifications.empty")}</Text>}
      renderItem={({ item }) => (
        <View className="bg-white rounded-2xl p-4 mb-3 shadow-sm">
          <Text className="text-xs text-gray-500">{item.created_at || "-"}</Text>
          <Text className="font-semibold text-brand-navy mt-1">
            {item.from_location} -&gt; {item.to_location}
          </Text>
          <Text className="text-brand-orange font-bold mt-1">
            {(item.price || 0).toLocaleString()} UZS
          </Text>
          <Text className="text-gray-600 mt-1">Rating: {(item as any).rating ?? "-"}</Text>
        </View>
      )}
    />
  );
}
