import { useCallback, useEffect, useState } from "react";
import { FlatList, View } from "react-native";
import { OrderCard } from "@/components/OrderCard";
import { FilterChip } from "@/components/ui/FilterChip";
import { apiClient } from "@/services/apiClient";
import type { Order } from "@/types";

const statuses = ["all", "pending", "accepted", "in_transit", "delivered"] as const;

export function AllOrdersScreen() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [status, setStatus] = useState<(typeof statuses)[number]>("all");

  const load = useCallback(async () => {
    try {
      const { data } = await apiClient.get<Order[]>("/admin/orders/", {
        params: { status: status === "all" ? undefined : status },
      });
      setOrders(data);
    } catch {
      setOrders([]);
    }
  }, [status]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <FlatList
      className="flex-1 bg-gray-50"
      data={orders}
      keyExtractor={(i) => i.id}
      contentContainerStyle={{ padding: 16 }}
      ListHeaderComponent={
        <View className="flex-row mb-3">
          {statuses.map((s) => (
            <FilterChip key={s} label={s} active={status === s} onPress={() => setStatus(s)} />
          ))}
        </View>
      }
      renderItem={({ item }) => <OrderCard order={item} />}
    />
  );
}
