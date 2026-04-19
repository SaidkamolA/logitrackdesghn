import { Ionicons } from "@expo/vector-icons";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, Pressable, RefreshControl, Text, View } from "react-native";
import { SkeletonList } from "@/components/ui/SkeletonList";
import { apiClient } from "@/services/apiClient";
import { useAuthStore } from "@/stores/authStore";
import { extractList } from "@/utils/api";
import type { AnalyticsSummary, Cargo, Order } from "@/types";
import type { CompositeNavigationProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import type {
  SupplierStackParamList,
  SupplierTabParamList,
} from "@/navigation/types";

type Nav = CompositeNavigationProp<
  BottomTabNavigationProp<SupplierTabParamList, "SupplierHome">,
  NativeStackNavigationProp<SupplierStackParamList>
>;

export function SupplierHomeScreen({ navigation }: { navigation: Nav }) {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const [stats, setStats] = useState<AnalyticsSummary | null>(null);
  const [recent, setRecent] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const [a, o] = await Promise.all([
        apiClient.get("/cargo/", { params: { supplier: "me", page_size: 100 } }),
        apiClient.get("/order/", { params: { cargo__supplier: "me", ordering: "-created_at", page_size: 5 } }),
      ]);
      const cargoList = extractList<Cargo>(a.data);
      const orderList = extractList<Order>(o.data);
      const completedOrders = orderList.filter((x) => x.status === "delivered");
      const totalRevenue = completedOrders.reduce(
        (sum, item) => sum + (((item as unknown as { agreed_price_uzs?: number }).agreed_price_uzs ?? 0)),
        0
      );

      setStats({
        active_listings: cargoList.filter((c) => c.status === "open").length,
        total_orders: orderList.length,
        total_revenue: totalRevenue,
      } as AnalyticsSummary);
      setRecent(orderList);
    } catch {
      setStats({ active_listings: 0, total_orders: 0, total_revenue: 0 });
      setRecent([]);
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
        <SkeletonList rows={4} />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      <FlatList
        data={recent}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} />}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        ListHeaderComponent={
          <View>
            <View className="flex-row items-end justify-between mb-6">
              <View className="flex-1 pr-3">
                <Text className="text-xs text-gray-500 uppercase tracking-wide mb-1">Dashboard</Text>
                <Text className="text-3xl font-black text-brand-navy">
                  {t("supplier.greeting", { name: `${user?.first_name || ""} ${user?.last_name || ""}`.trim() })}
                </Text>
              </View>
              <View className="w-10 h-10 rounded-full bg-brand-navy items-center justify-center">
                <Text className="text-white font-bold">
                  {`${user?.first_name?.[0] || ""}${user?.last_name?.[0] || ""}`.trim() || "S"}
                </Text>
              </View>
            </View>

            <View className="flex-row mb-4">
              <Pressable
                className="bg-blue-100 px-4 py-3 rounded-xl flex-row items-center mr-2"
                onPress={() => navigation.navigate("MyListings")}
              >
                <Ionicons name="list" size={18} color="#1E3A8A" />
                <Text className="text-brand-navy font-semibold ml-2">My Listings</Text>
              </Pressable>
              <Pressable
                className="bg-brand-orange px-4 py-3 rounded-xl flex-row items-center"
                onPress={() => navigation.navigate("CreateCargo")}
              >
                <Ionicons name="add" size={18} color="#FFFFFF" />
                <Text className="text-white font-semibold ml-2">Create Cargo</Text>
              </Pressable>
            </View>

            <View className="bg-gradient-to-br from-brand-navy to-blue-700 rounded-3xl p-6 mb-4">
              <View className="flex-row items-start justify-between">
                <View>
                  <Text className="text-blue-100 text-xs uppercase">Total Earnings</Text>
                  <Text className="text-white text-3xl font-black mt-1">
                    {(stats?.total_revenue ?? 0).toLocaleString()} UZS
                  </Text>
                </View>
                <View className="bg-white/20 rounded-xl p-2">
                  <Ionicons name="trending-up" size={24} color="#FFFFFF" />
                </View>
              </View>
              <View className="flex-row mt-6">
                <View className="mr-8">
                  <Text className="text-blue-100 text-xs uppercase">Active</Text>
                  <Text className="text-white text-xl font-bold">{stats?.active_listings ?? 0}</Text>
                </View>
                <View>
                  <Text className="text-blue-100 text-xs uppercase">Total Orders</Text>
                  <Text className="text-white text-xl font-bold">{stats?.total_orders ?? 0}</Text>
                </View>
              </View>
            </View>

            <Text className="text-xl font-bold text-brand-navy mb-3">{t("supplier.recentOrders")}</Text>
          </View>
        }
        ListEmptyComponent={
          <Text className="text-gray-500 text-center mt-8">{t("notifications.empty")}</Text>
        }
        renderItem={({ item }) => (
          <View className="bg-white rounded-2xl p-4 mb-3 shadow-sm">
            <View className="flex-row items-start justify-between">
              <View className="flex-1 pr-2">
                <Text className="text-brand-navy font-bold text-base">{item.cargo_title || `Order #${item.id}`}</Text>
                <Text className="text-gray-500 text-sm mt-1">
                  {item.from_location || "-"} -> {item.to_location || "-"}
                </Text>
              </View>
              <View
                className={`px-3 py-1 rounded-full ${
                  item.status === "in_transit"
                    ? "bg-blue-100"
                    : item.status === "delivered"
                      ? "bg-green-100"
                      : item.status === "cancelled"
                        ? "bg-red-100"
                        : "bg-orange-100"
                }`}
              >
                <Text
                  className={`text-xs font-semibold uppercase ${
                    item.status === "in_transit"
                      ? "text-blue-700"
                      : item.status === "delivered"
                        ? "text-green-700"
                        : item.status === "cancelled"
                          ? "text-red-700"
                          : "text-orange-700"
                  }`}
                >
                  {item.status}
                </Text>
              </View>
            </View>
            <View className="flex-row items-center justify-between mt-4 pt-3 border-t border-gray-100">
              <Text className="text-gray-500 text-sm">
                {item.created_at ? new Date(item.created_at).toLocaleDateString() : "-"}
              </Text>
              <Text className="text-brand-orange text-lg font-bold">
                {Number(item.agreed_price_uzs ?? item.price ?? 0).toLocaleString()} UZS
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}
