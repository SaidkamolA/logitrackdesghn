import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, RefreshControl, View } from "react-native";
import { OrderCard } from "@/components/OrderCard";
import { SkeletonList } from "@/components/ui/SkeletonList";
import { apiClient } from "@/services/apiClient";
import { extractList } from "@/utils/api";
import type { Order } from "@/types";
import type { CompositeNavigationProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import type { BuyerStackParamList, BuyerTabParamList } from "@/navigation/types";

type Nav = CompositeNavigationProp<
  BottomTabNavigationProp<BuyerTabParamList, "MyOrders">,
  NativeStackNavigationProp<BuyerStackParamList>
>;

export function MyOrdersScreen({ navigation }: { navigation: Nav }) {
  const { t } = useTranslation();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const { data } = await apiClient.get("/order/", { params: { buyer: "me" } });
      setOrders(extractList<Order>(data));
    } catch {
      setOrders([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) {
    return (
      <View className="flex-1 bg-gray-50 p-4">
        <SkeletonList />
      </View>
    );
  }

  return (
    <FlatList
      className="flex-1 bg-gray-50"
      data={orders}
      keyExtractor={(o) => o.id}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} />
      }
      contentContainerStyle={{ padding: 16 }}
      renderItem={({ item }) => (
        <OrderCard order={item} onPress={() => navigation.navigate("OrderDetail", { id: item.id })} />
      )}
    />
  );
}
