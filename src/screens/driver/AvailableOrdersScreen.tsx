import { useTranslation } from "react-i18next";
import { useCallback, useEffect, useState } from "react";
import { FlatList, RefreshControl, Text, View } from "react-native";
import Toast from "react-native-toast-message";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { apiClient } from "@/services/apiClient";
import { extractList } from "@/utils/api";
import type { Order } from "@/types";

interface Truck {
  id: number;
}

export function AvailableOrdersScreen() {
  const { t } = useTranslation();
  const [orders, setOrders] = useState<Order[]>([]);
  const [trucks, setTrucks] = useState<Truck[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const { data } = await apiClient.get("/order/", { params: { status: "pending" } });
      setOrders(extractList<Order>(data));
      const truckRes = await apiClient.get("/truck/");
      setTrucks(extractList<Truck>(truckRes.data));
    } catch {
      setOrders([]);
      setTrucks([]);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const accept = async (orderId: string) => {
    const truckId = trucks[0]?.id;
    if (!truckId) {
      Toast.show({ type: "error", text1: "Mashina topilmadi. Avval truck qo'shing." });
      return;
    }
    await apiClient.post("/order/accept/", { order_id: orderId, truck_id: truckId });
    await load();
  };

  return (
    <FlatList
      className="flex-1 bg-gray-50"
      data={orders}
      keyExtractor={(i) => i.id}
      contentContainerStyle={{ padding: 16 }}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} />}
      renderItem={({ item }) => (
        <View className="bg-white rounded-2xl p-4 mb-3 shadow-sm">
          <Text className="text-brand-navy font-bold">{item.cargo_title}</Text>
          <Text className="text-gray-600 mt-1">{item.from_location} -&gt; {item.to_location}</Text>
          <Text className="text-brand-orange font-semibold mt-1">{(item.price || 0).toLocaleString()} UZS</Text>
          <View className="mt-3">
            <PrimaryButton title={t("driver.accept")} onPress={() => accept(item.id)} />
          </View>
        </View>
      )}
    />
  );
}
