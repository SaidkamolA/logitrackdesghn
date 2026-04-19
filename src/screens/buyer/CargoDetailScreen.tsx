import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Alert, ScrollView, Text, View } from "react-native";
import MapView, { Marker, Polyline } from "react-native-maps";
import Toast from "react-native-toast-message";
import { ConfirmOrderModal } from "@/components/ConfirmOrderModal";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { CITY_COORDS } from "@/constants/cityCoords";
import { apiClient } from "@/services/apiClient";
import type { Cargo } from "@/types";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { BuyerStackParamList } from "@/navigation/types";
import { Ionicons } from "@expo/vector-icons";

type Props = NativeStackScreenProps<BuyerStackParamList, "CargoDetail">;

export function CargoDetailScreen({ route, navigation }: Props) {
  const { t } = useTranslation();
  const { id } = route.params;
  const [cargo, setCargo] = useState<Cargo | null>(null);
  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await apiClient.get<Cargo>(`/cargo/${id}/`);
        setCargo(data);
      } catch {
        Toast.show({ type: "error", text1: t("common.error") });
      }
    })();
  }, [id, t]);

  const from = cargo ? CITY_COORDS[cargo.from_location] : null;
  const to = cargo ? CITY_COORDS[cargo.to_location] : null;
  const cargoPrice = Number((cargo as unknown as { price?: number; price_uzs?: number })?.price ?? (cargo as unknown as { price_uzs?: number })?.price_uzs ?? 0);

  const confirm = async () => {
    if (!cargo) return;
    setLoading(true);
    try {
      const { data } = await apiClient.post<{ id: string }>("/order/", { cargo_id: cargo.id });
      Toast.show({ type: "success", text1: "Order placed" });
      Alert.alert("Success", `Order created: #${data.id}`);
      setModal(false);
      navigation.navigate("BuyerTabs", { screen: "MyOrders" });
    } catch {
      Toast.show({ type: "error", text1: t("common.error") });
    } finally {
      setLoading(false);
    }
  };

  if (!cargo) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text className="text-gray-500">{t("common.loading")}</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <View className="p-4">
          <Text className="text-2xl font-bold text-brand-navy">{cargo.title}</Text>
          <Text className="text-gray-600 mt-2">{cargo.description}</Text>
          <View className="flex-row justify-between mt-4">
            <Text className="text-gray-600">{cargo.weight_kg} kg</Text>
            <Text className="text-brand-orange text-xl font-bold">
              {cargoPrice.toLocaleString()} UZS
            </Text>
          </View>
        </View>

        {from && to ? (
          <MapView
            className="h-48 w-full"
            initialRegion={{
              latitude: (from.latitude + to.latitude) / 2,
              longitude: (from.longitude + to.longitude) / 2,
              latitudeDelta: 4,
              longitudeDelta: 4,
            }}
          >
            <Marker coordinate={from} title={cargo.from_location} />
            <Marker coordinate={to} title={cargo.to_location} />
            <Polyline
              coordinates={[from, to]}
              strokeColor="#F97316"
              strokeWidth={3}
            />
          </MapView>
        ) : null}

        <View className="flex-row items-center p-4 border-t border-gray-100">
          <View className="w-12 h-12 rounded-full bg-brand-orange items-center justify-center mr-3">
            <Text className="text-white font-bold text-lg">
              {(cargo.supplier_name || "S").slice(0, 1)}
            </Text>
          </View>
          <View className="flex-1">
            <Text className="font-semibold text-brand-navy">{cargo.supplier_name}</Text>
            <View className="flex-row items-center">
              <Ionicons name="star" size={14} color="#FBBF24" />
              <Text className="text-gray-500 text-sm ml-1">
                {cargo.supplier_rating?.toFixed(1) ?? "—"}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100">
        <PrimaryButton title={t("buyer.placeOrder")} onPress={() => setModal(true)} />
      </View>

      <ConfirmOrderModal
        visible={modal}
        cargo={cargo}
        loading={loading}
        onConfirm={confirm}
        onClose={() => setModal(false)}
        title={t("buyer.placeOrder")}
        confirmLabel={t("buyer.confirm")}
      />
    </View>
  );
}
