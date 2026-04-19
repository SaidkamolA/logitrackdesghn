import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Linking, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import MapView, { Marker } from "react-native-maps";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { apiClient } from "@/services/apiClient";
import { websocketManager } from "@/services/websocketManager";
import { useAuthStore } from "@/stores/authStore";
import type { TrackingPayload } from "@/types";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { BuyerStackParamList } from "@/navigation/types";
import { Ionicons } from "@expo/vector-icons";
import { Pressable } from "react-native";

type Props = NativeStackScreenProps<BuyerStackParamList, "OrderTracking">;

export function OrderTrackingScreen({ route }: Props) {
  const { t } = useTranslation();
  const { id } = route.params;
  const insets = useSafeAreaInsets();
  const sheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ["28%", "45%"], []);
  const [pos, setPos] = useState<{ latitude: number; longitude: number } | null>({
    latitude: 41.2995,
    longitude: 69.2401,
  });
  const token = useAuthStore((s) => s.token || undefined);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await apiClient.get<TrackingPayload>(`/location/${id}/`);
        const payload = data as TrackingPayload & {
          points?: Array<{ lat?: number; lng?: number }>;
        };
        const latestPoint = payload.points?.[0];
        if (latestPoint?.lat != null && latestPoint?.lng != null) {
          setPos({ latitude: latestPoint.lat, longitude: latestPoint.lng });
        } else if (payload.latitude != null && payload.longitude != null) {
          setPos({ latitude: payload.latitude, longitude: payload.longitude });
        }
      } catch {
        /* noop */
      }
    })();
  }, [id]);

  useEffect(() => {
    const channel = `order_tracking_${id}`;
    const unsub = websocketManager.connect(channel, token, (msg) => {
      const m = msg as TrackingPayload & { lat?: number; lng?: number };
      const latitude = m.latitude ?? m.lat;
      const longitude = m.longitude ?? m.lng;
      if (latitude != null && longitude != null) {
        setPos({ latitude, longitude });
      }
    });
    const interval = setInterval(() => {
      websocketManager.send(channel, { type: "ping", order_id: id });
    }, 5000);
    return () => {
      clearInterval(interval);
      unsub();
    };
  }, [id, token]);

  const openCall = useCallback(() => {
    Linking.openURL("tel:+998901234567");
  }, []);

  return (
    <GestureHandlerRootView className="flex-1">
      <MapView className="flex-1" region={{ ...pos!, latitudeDelta: 0.2, longitudeDelta: 0.2 }}>
        {pos ? (
          <Marker coordinate={pos}>
            <View className="items-center">
              <Ionicons name="bus" size={36} color="#2563EB" />
            </View>
          </Marker>
        ) : null}
      </MapView>

      <View
        className="absolute top-0 left-0 right-0 flex-row items-center justify-between px-4 bg-white/90"
        style={{ paddingTop: insets.top + 8, paddingBottom: 8 }}
      >
        <Text className="text-brand-navy font-semibold">{t("buyer.tracking")}</Text>
        <StatusBadge status="in_transit" />
      </View>

      <BottomSheet ref={sheetRef} index={0} snapPoints={snapPoints} enablePanDownToClose={false}>
        <BottomSheetView className="px-4 pb-8">
          <Text className="text-lg font-bold text-brand-navy">Driver</Text>
          <Text className="text-gray-700 mt-1">Sample Driver</Text>
          <Pressable
            className="flex-row items-center mt-3 bg-brand-orange rounded-2xl py-3 px-4"
            onPress={openCall}
          >
            <Ionicons name="call" color="white" size={20} />
            <Text className="text-white font-semibold ml-2">+998 90 123 45 67</Text>
          </Pressable>
          <Text className="text-gray-600 mt-3">Truck: Isuzu NPR · 3.5t</Text>
          <View className="flex-row items-center mt-2">
            <View className="w-2 h-2 rounded-full bg-green-500 mr-2" />
            <Text className="text-gray-600">Live ETA ~ 2h 10m</Text>
          </View>
        </BottomSheetView>
      </BottomSheet>
    </GestureHandlerRootView>
  );
}
