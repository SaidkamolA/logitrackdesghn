import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import type { Cargo } from "@/types";
import { StatusBadge } from "@/components/ui/StatusBadge";

interface Props {
  cargo: Cargo;
  onPress?: () => void;
  showStatus?: boolean;
}

export function CargoCard({ cargo, onPress, showStatus }: Props) {
  const fromLocation = (cargo.from_location || (cargo as unknown as { pickup_address?: string }).pickup_address || "—");
  const toLocation = (cargo.to_location || (cargo as unknown as { delivery_address?: string }).delivery_address || "—");
  const weight = Number(
    cargo.weight_kg ?? (cargo as unknown as { weight_kg?: number | string }).weight_kg ?? 0
  );
  const price = Number(
    cargo.price ??
      (cargo as unknown as { price_uzs?: number | string }).price_uzs ??
      0
  );

  const C = (
    <View className="bg-white rounded-2xl shadow-sm p-4 mb-3">
      <View className="flex-row justify-between items-start">
        <Text className="text-base font-semibold text-brand-navy flex-1 pr-2">{cargo.title}</Text>
        {showStatus ? <StatusBadge status={cargo.status} kind="cargo" /> : null}
      </View>
      <View className="flex-row items-center mt-2">
        <Ionicons name="navigate-outline" size={16} color="#F97316" />
        <Text className="text-sm text-gray-600 ml-1">
          {fromLocation} → {toLocation}
        </Text>
      </View>
      <View className="flex-row justify-between mt-3">
        <Text className="text-sm text-gray-500">{weight} kg</Text>
        <Text className="text-brand-orange font-bold">{price.toLocaleString()} UZS</Text>
      </View>
      {cargo.supplier_rating != null ? (
        <View className="flex-row items-center mt-2">
          <Ionicons name="star" size={14} color="#FBBF24" />
          <Text className="text-xs text-gray-500 ml-1">{cargo.supplier_rating.toFixed(1)}</Text>
        </View>
      ) : null}
    </View>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} className="active:opacity-90">
        {C}
      </Pressable>
    );
  }
  return C;
}
