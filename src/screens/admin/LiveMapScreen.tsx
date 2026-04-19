import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { apiClient } from "@/services/apiClient";

interface MarkerItem {
  id: string;
  latitude: number;
  longitude: number;
  status: "in_transit" | "delivered" | "idle";
  driver_name?: string;
}

interface AdminLiveTrackingItem {
  order_id: number;
  lat: number;
  lng: number;
  recorded_at: string;
  driver_id: number;
}

export function LiveMapScreen() {
  const [drivers, setDrivers] = useState<MarkerItem[]>([]);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const { data } = await apiClient.get<{ active_orders: AdminLiveTrackingItem[] }>(
          "/admin/tracking/live/"
        );
        if (mounted) {
          setDrivers(
            (data.active_orders || []).map((item) => ({
              id: String(item.order_id),
              latitude: item.lat,
              longitude: item.lng,
              status: "in_transit",
              driver_name: `Driver #${item.driver_id}`,
            }))
          );
        }
      } catch {
        if (mounted) setDrivers([]);
      }
    };
    load();
    const id = setInterval(load, 10000);
    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, []);

  const first = drivers[0];

  return (
    <View className="flex-1">
      <MapView
        style={{ flex: 1 }}
        initialRegion={{ latitude: 41.2995, longitude: 69.2401, latitudeDelta: 3, longitudeDelta: 3 }}
      >
        {drivers.map((d) => (
          <Marker
            key={d.id}
            coordinate={{ latitude: d.latitude, longitude: d.longitude }}
            title={d.driver_name || d.id}
            pinColor={d.status === "in_transit" ? "#F97316" : d.status === "delivered" ? "#22C55E" : "#9CA3AF"}
          />
        ))}
      </MapView>
      <View className="absolute bottom-4 left-4 right-4 bg-white rounded-2xl p-4 shadow-sm">
        <Text className="font-semibold text-brand-navy">{first?.driver_name || "—"}</Text>
        <Text className="text-gray-600 mt-1">Status: {first?.status || "idle"}</Text>
      </View>
    </View>
  );
}
