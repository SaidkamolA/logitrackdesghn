import { useTranslation } from "react-i18next";
import { useCallback, useEffect, useState } from "react";
import { Text, View } from "react-native";
import { TruckLogo } from "@/components/TruckLogo";
import { EmptyState } from "@/components/ui/EmptyState";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { apiClient } from "@/services/apiClient";
import { extractList } from "@/utils/api";
import type { Order } from "@/types";

export function DriverHomeScreen() {
  const { t } = useTranslation();
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);

  const load = useCallback(async () => {
    try {
      const { data } = await apiClient.get("/order/", {
        params: { driver: "me", status: "accepted" },
      });
      setActiveOrder(extractList<Order>(data)[0] || null);
    } catch {
      setActiveOrder(null);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const startDelivery = async () => {
    if (!activeOrder) return;
    await apiClient.patch(`/order/${activeOrder.id}/`, { status: "in_transit" });
    await load();
  };

  if (activeOrder) {
    return (
      <View className="flex-1 bg-gray-50 p-4">
        <View className="bg-white rounded-2xl shadow-sm p-4">
          <Text className="text-brand-navy font-bold text-lg">{activeOrder.cargo_title}</Text>
          <Text className="text-gray-600 mt-1">Pickup: {activeOrder.from_location}</Text>
          <Text className="text-gray-600">Delivery: {activeOrder.to_location}</Text>
          <View className="mt-4">
            <PrimaryButton title={t("driver.startDelivery")} onPress={startDelivery} />
          </View>
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      <EmptyState
        title={t("driver.home")}
        subtitle="Active order card appears here when driver accepts an order."
        illustration={<TruckLogo size={120} />}
      />
    </View>
  );
}
