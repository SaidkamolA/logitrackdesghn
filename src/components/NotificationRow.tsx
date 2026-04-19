import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import type { AppNotification } from "@/types";
import { formatDistanceToNow } from "date-fns";

const iconMap: Record<AppNotification["type"], keyof typeof Ionicons.glyphMap> = {
  order: "receipt-outline",
  truck: "car-outline",
  check: "checkmark-circle-outline",
  message: "chatbubble-outline",
  system: "notifications-outline",
};

const colorMap: Record<AppNotification["type"], string> = {
  order: "#F97316",
  truck: "#1E3A5F",
  check: "#16A34A",
  message: "#2563EB",
  system: "#64748B",
};

export function NotificationRow({
  n,
  onPress,
}: {
  n: AppNotification;
  onPress?: () => void;
}) {
  const time = formatDistanceToNow(new Date(n.created_at), { addSuffix: true });
  return (
    <Pressable
      onPress={onPress}
      className={`flex-row items-center px-4 py-3 border-b border-gray-100 ${
        !n.read ? "bg-orange-50" : "bg-white"
      }`}
    >
      <View
        className="w-10 h-10 rounded-full items-center justify-center mr-3"
        style={{ backgroundColor: `${colorMap[n.type]}22` }}
      >
        <Ionicons name={iconMap[n.type]} size={22} color={colorMap[n.type]} />
      </View>
      <View className="flex-1">
        <Text className="text-brand-navy font-medium">{n.title}</Text>
        <Text className="text-gray-600 text-sm mt-0.5">{n.body}</Text>
        <Text className="text-xs text-gray-400 mt-1">{time}</Text>
      </View>
    </Pressable>
  );
}
