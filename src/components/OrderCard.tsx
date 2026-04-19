import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import type { Order } from "@/types";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { format } from "date-fns";

interface Props {
  order: Order;
  onPress?: () => void;
}

export function OrderCard({ order, onPress }: Props) {
  const dateStr = order.created_at
    ? format(new Date(order.created_at), "dd MMM yyyy HH:mm")
    : "";
  const orderTitle = order.cargo_title || `Order #${order.id}`;

  const C = (
    <View className="bg-white rounded-2xl shadow-sm p-4 mb-3 flex-row items-center">
      <View className="flex-1">
        <Text className="text-base font-semibold text-brand-navy">
          {orderTitle}
        </Text>
        <Text className="text-xs text-gray-500 mt-1">{dateStr}</Text>
      </View>
      <StatusBadge status={order.status} kind="order" />
      {onPress ? <Ionicons name="chevron-forward" size={20} color="#94A3B8" /> : null}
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
