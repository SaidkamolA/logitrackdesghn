import { useCallback, useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { MetricCard } from "@/components/MetricCard";
import { apiClient } from "@/services/apiClient";
import type { AdminMetric } from "@/types";

export function AdminDashboardScreen() {
  const [metrics, setMetrics] = useState<AdminMetric[]>([
    { label: "Users", value: 0, trend: "flat" as const },
    { label: "Orders", value: 0, trend: "flat" as const },
    { label: "Active Trucks", value: 0, trend: "flat" as const },
    { label: "Revenue", value: 0, trend: "flat" as const },
  ]);

  const load = useCallback(async () => {
    try {
      const { data } = await apiClient.get("/admin/analytics/");
      setMetrics([
        { label: "Users", value: data.total_users ?? 0, trend: "up" },
        { label: "Orders", value: data.total_orders ?? 0, trend: "up" },
        { label: "Active Trucks", value: data.active_shipments ?? 0, trend: "flat" },
        { label: "Revenue", value: data.revenue ?? 0, trend: "up" },
      ]);
    } catch {
      /* noop */
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <FlatList
      className="flex-1 bg-gray-50"
      data={metrics}
      keyExtractor={(i) => i.label}
      numColumns={2}
      contentContainerStyle={{ padding: 12 }}
      renderItem={({ item }) => <MetricCard metric={item} />}
      ListFooterComponent={
        <View className="bg-white rounded-2xl p-4 m-1 shadow-sm">
          <Text className="text-brand-navy font-semibold">Recent activity</Text>
          <Text className="text-gray-600 mt-2">Driver approved</Text>
          <Text className="text-gray-600 mt-1">Order delivered</Text>
        </View>
      }
    />
  );
}
