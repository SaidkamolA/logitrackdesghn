import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Alert, FlatList, Pressable, RefreshControl, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Swipeable } from "react-native-gesture-handler";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";
import { SkeletonList } from "@/components/ui/SkeletonList";
import { apiClient } from "@/services/apiClient";
import { extractList } from "@/utils/api";
import type { Cargo } from "@/types";

type Filter = "all" | "active" | "pending";

const FILTERS: Array<{ key: Filter; label: string }> = [
  { key: "all", label: "All Loads" },
  { key: "active", label: "Active" },
  { key: "pending", label: "Pending" },
];

export function MyListingsScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const [items, setItems] = useState<Cargo[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const { data } = await apiClient.get("/cargo/", { params: { supplier: "me" } });
      setItems(extractList<Cargo>(data));
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filteredItems = items.filter((item) => {
    const status = String(item.status || "").toLowerCase();
    if (filter === "active") return status === "active" || status === "open";
    if (filter === "pending") return status === "booked" || status === "assigned" || status === "pending";
    return true;
  });

  const getStatusPill = (status?: string) => {
    const normalized = String(status || "").toLowerCase();
    if (normalized === "active" || normalized === "open") {
      return { text: "Active", classes: "bg-green-100 text-green-700" };
    }
    if (normalized === "booked" || normalized === "assigned" || normalized === "pending") {
      return { text: "Pending", classes: "bg-orange-100 text-orange-700" };
    }
    return { text: "Completed", classes: "bg-gray-200 text-gray-600" };
  };

  const remove = (id: string) => {
    Alert.alert(t("common.delete"), "", [
      { text: t("common.cancel"), style: "cancel" },
      {
        text: t("common.delete"),
        style: "destructive",
        onPress: async () => {
          try {
            await apiClient.delete(`/cargo/${id}/`);
            setItems((prev) => prev.filter((c) => c.id !== id));
            Toast.show({ type: "success", text1: "Deleted" });
          } catch {
            Toast.show({ type: "error", text1: t("common.error") });
          }
        },
      },
    ]);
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
      data={filteredItems}
      keyExtractor={(i) => i.id}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} />
      }
      contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
      ListHeaderComponent={
        <View className="mb-4">
          <View className="bg-white/90 rounded-2xl px-4 py-3 flex-row items-center justify-between mb-4">
            <Pressable className="p-2 -ml-2">
              <Ionicons name="arrow-back" size={20} color="#64748B" />
            </Pressable>
            <Text className="text-lg font-black text-brand-navy">LogiTrack</Text>
            <View className="w-8 h-8 rounded-full bg-blue-100 items-center justify-center">
              <Ionicons name="person" size={16} color="#1E3A8A" />
            </View>
          </View>

          <Text className="text-3xl font-bold tracking-tight text-brand-navy">MyListings</Text>
          <Text className="text-gray-600 mt-1 text-base">Manage your active, pending, and completed cargo loads.</Text>

          <View className="flex-row items-center justify-between bg-gray-100 p-2 rounded-xl mt-4">
            <View className="flex-row flex-1">
              {FILTERS.map((f) => {
                const active = filter === f.key;
                return (
                  <Pressable
                    key={f.key}
                    className={`px-4 py-2 rounded-md mr-2 ${active ? "bg-white" : "bg-transparent"}`}
                    onPress={() => setFilter(f.key)}
                  >
                    <Text className={`${active ? "text-brand-navy" : "text-gray-500"} text-xs font-semibold uppercase`}>
                      {f.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <Pressable
              className="bg-brand-navy rounded-xl px-4 py-2.5 flex-row items-center"
              onPress={() => navigation.navigate("CreateCargo")}
            >
              <Ionicons name="add" size={16} color="#FFFFFF" />
              <Text className="text-white text-xs font-semibold uppercase ml-1">New Listing</Text>
            </Pressable>
          </View>
        </View>
      }
      renderItem={({ item }) => (
        <Swipeable
          renderRightActions={() => (
            <Pressable
              className="bg-red-500 justify-center px-6 rounded-2xl mb-3"
              onPress={() => remove(item.id)}
            >
              <Text className="text-white font-semibold">{t("common.delete")}</Text>
            </Pressable>
          )}
        >
          <View className="bg-white rounded-xl p-5 mb-3 shadow-sm">
            <View className="flex-row items-start justify-between">
              <View className="flex-1 pr-3">
                <Text className="text-brand-navy text-base font-bold" numberOfLines={1}>
                  {item.title}
                </Text>
                <Text className="text-gray-400 text-xs mt-1 uppercase">ID: {item.id}</Text>
              </View>
              <View className={`px-3 py-1 rounded-full ${getStatusPill(item.status).classes}`}>
                <Text className="text-xs font-semibold uppercase">{getStatusPill(item.status).text}</Text>
              </View>
            </View>

            <View className="mt-4 flex-row">
              <View className="items-center mr-3">
                <Ionicons name="ellipse-outline" size={14} color="#1E3A8A" />
                <View className="h-7 border-l border-dashed border-gray-300 my-1" />
                <Ionicons name="location" size={14} color="#F97316" />
              </View>
              <View className="flex-1">
                <Text className="text-xs uppercase text-gray-400">Origin</Text>
                <Text className="text-gray-700 font-medium">{item.from_location}</Text>
                <Text className="text-xs uppercase text-gray-400 mt-3">Destination</Text>
                <Text className="text-gray-700 font-medium">{item.to_location}</Text>
              </View>
            </View>

            <View className="mt-4 pt-4 border-t border-gray-100 flex-row justify-between">
              <View>
                <Text className="text-xs uppercase text-gray-400">Weight</Text>
                <Text className="text-gray-800 font-medium">{Number(item.weight_kg || 0).toLocaleString()} kg</Text>
              </View>
              <View className="items-end">
                <Text className="text-xs uppercase text-gray-400">Rate</Text>
                <Text className="text-brand-orange text-lg font-bold">
                  {Number(item.price ?? item.price_uzs ?? 0).toLocaleString()} UZS
                </Text>
              </View>
            </View>
          </View>
        </Swipeable>
      )}
      ListEmptyComponent={
        <Text className="text-center text-gray-500 mt-10">{t("notifications.empty")}</Text>
      }
    />
  );
}
