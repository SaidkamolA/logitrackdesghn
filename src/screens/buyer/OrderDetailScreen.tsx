import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, ScrollView, Text, View } from "react-native";
import { StatusTimeline } from "@/components/StatusTimeline";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { apiClient } from "@/services/apiClient";
import type { Order } from "@/types";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { BuyerStackParamList } from "@/navigation/types";

type Props = NativeStackScreenProps<BuyerStackParamList, "OrderDetail">;

export function OrderDetailScreen({ route, navigation }: Props) {
  const { t } = useTranslation();
  const { id } = route.params;
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await apiClient.get<Order>(`/order/${id}`);
        setOrder(data);
      } catch {
        /* noop */
      }
    })();
  }, [id]);

  if (!order) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text>{t("common.loading")}</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-gray-50" contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
      <View className="bg-white rounded-2xl p-4 shadow-sm mb-4">
        <Text className="text-xl font-bold text-brand-navy">{order.cargo_title}</Text>
        <Text className="text-gray-600 mt-2">
          {order.from_location} → {order.to_location}
        </Text>
        <Text className="text-brand-orange font-bold mt-2">{order.price?.toLocaleString()} UZS</Text>
      </View>

      <StatusTimeline status={order.status} />

      {order.driver_name ? (
        <View className="bg-white rounded-2xl p-4 shadow-sm mt-4">
          <Text className="font-semibold text-brand-navy mb-2">Driver</Text>
          <Text>{order.driver_name}</Text>
          <Text className="text-gray-500">{order.driver_phone}</Text>
          <Text className="text-gray-500 text-sm mt-1">{order.truck_details}</Text>
        </View>
      ) : null}

      <View className="flex-row gap-3 mt-6">
        <View className="flex-1">
          <PrimaryButton
            title={t("common.chat")}
            onPress={() =>
              navigation.navigate("ChatRoom", {
                orderId: order.id,
                cargoTitle: order.cargo_title,
              })
            }
          />
        </View>
        {order.status === "in_transit" ? (
          <View className="flex-1">
            <Pressable
              className="rounded-2xl py-4 px-6 items-center border border-brand-orange"
              onPress={() => navigation.navigate("OrderTracking", { id: order.id })}
            >
              <View className="flex-row items-center">
                <Ionicons name="navigate" size={18} color="#F97316" />
                <Text className="text-brand-orange font-semibold ml-1">{t("common.track")}</Text>
              </View>
            </Pressable>
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
}
