import { useTranslation } from "react-i18next";
import { useEffect, useRef, useState } from "react";
import { Text, View } from "react-native";
import { LocationIndicator } from "@/components/LocationIndicator";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useDriverLocation } from "@/hooks/useLocation";
import { apiClient } from "@/services/apiClient";
import { websocketManager } from "@/services/websocketManager";
import { useAuthStore } from "@/stores/authStore";
import { extractList } from "@/utils/api";
import type { Order } from "@/types";

export function ActiveDeliveryScreen() {
  const { t } = useTranslation();
  const token = useAuthStore((s) => s.token || undefined);
  const [order, setOrder] = useState<Order | null>(null);
  const { position } = useDriverLocation(!!order, 5000);
  const backupTickRef = useRef(0);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await apiClient.get("/order/", {
          params: { driver: "me", status: "in_transit" },
        });
        setOrder(extractList<Order>(data)[0] || null);
      } catch {
        setOrder(null);
      }
    })();
  }, []);

  useEffect(() => {
    if (!order || !position) return;
    const channel = `order_tracking_${order.id}`;
    const unsubscribe = websocketManager.connect(channel, token, () => {});

    const payload = {
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
      order_id: order.id,
      timestamp: Date.now(),
    };
    websocketManager.send(channel, payload);

    backupTickRef.current += 1;
    if (backupTickRef.current % 6 === 0) {
      apiClient.post("/location/update/", payload).catch(() => undefined);
    }

    return () => {
      unsubscribe();
    };
  }, [order, position, token]);

  const complete = async () => {
    if (!order) return;
    await apiClient.patch(`/order/${order.id}/`, { status: "delivered" });
    websocketManager.disconnect(`order_tracking_${order.id}`);
    setOrder(null);
  };

  const stop = () => {
    if (!order) return;
    websocketManager.disconnect(`order_tracking_${order.id}`);
    setOrder(null);
  };

  if (!order) {
    return (
      <View className="flex-1 bg-gray-50 p-4 items-center justify-center">
        <Text className="text-gray-500">No active in-transit order</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50 p-4">
      <View className="bg-white rounded-2xl p-4 shadow-sm">
        <View className="flex-row items-center justify-between">
          <Text className="text-lg font-bold text-brand-navy">{t("driver.active")}</Text>
          <LocationIndicator />
        </View>
        <Text className="text-gray-600 mt-2">
          {order.cargo_title} | {order.from_location} -&gt; {order.to_location}
        </Text>
        <View className="flex-row mt-5">
          <View className="flex-1 mr-2">
            <PrimaryButton title={t("driver.stop")} variant="outline" onPress={stop} />
          </View>
          <View className="flex-1 ml-2">
            <PrimaryButton title={t("driver.complete")} onPress={complete} />
          </View>
        </View>
      </View>
    </View>
  );
}
