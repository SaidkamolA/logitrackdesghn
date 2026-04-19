import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, Pressable, RefreshControl, Text, View } from "react-native";
import Toast from "react-native-toast-message";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { SkeletonList } from "@/components/ui/SkeletonList";
import { apiClient } from "@/services/apiClient";
import { extractList } from "@/utils/api";
import type { Order } from "@/types";

export function OrderRequestsScreen() {
  const { t } = useTranslation();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const { data } = await apiClient.get("/order/", {
        params: { cargo__supplier: "me" },
      });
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

  const patch = async (id: string, status: "accepted" | "cancelled") => {
    try {
      await apiClient.patch(`/order/${id}/`, { status });
      Toast.show({ type: "success", text1: status });
      load();
    } catch {
      Toast.show({ type: "error", text1: t("common.error") });
    }
  };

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
        <View className="bg-white rounded-2xl shadow-sm p-4 mb-3">
          {(() => {
            const price = Number(
              (item as unknown as { price?: number; agreed_price_uzs?: number; suggested_price_uzs?: number }).price ??
                (item as unknown as { agreed_price_uzs?: number }).agreed_price_uzs ??
                (item as unknown as { suggested_price_uzs?: number }).suggested_price_uzs ??
                0
            );
            return (
              <>
          <View className="flex-row items-center mb-2">
            <View className="w-10 h-10 rounded-full bg-brand-navy items-center justify-center mr-3">
              <Text className="text-white font-bold">
                {(item.buyer_name || "?").slice(0, 1).toUpperCase()}
              </Text>
            </View>
            <View className="flex-1">
              <Text className="font-semibold text-brand-navy">{item.buyer_name}</Text>
              <Text className="text-gray-600 text-sm">{item.cargo_title}</Text>
            </View>
            <Text className="text-brand-orange font-bold">{price.toLocaleString()} UZS</Text>
          </View>
          <View className="flex-row gap-2 mt-2">
            <View className="flex-1">
              <PrimaryButton title={t("common.accept")} onPress={() => patch(item.id, "accepted")} />
            </View>
            <View className="flex-1">
              <Pressable
                className="rounded-2xl py-4 px-6 items-center bg-red-500"
                onPress={() => patch(item.id, "cancelled")}
              >
                <Text className="text-white font-semibold">{t("common.reject")}</Text>
              </Pressable>
            </View>
          </View>
              </>
            );
          })()}
        </View>
      )}
      ListEmptyComponent={
        <Text className="text-center text-gray-500 mt-10">{t("notifications.empty")}</Text>
      }
    />
  );
}
