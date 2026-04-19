import { Text, View } from "react-native";
import type { CargoStatus, OrderStatus } from "@/types";

const cargoStyle: Record<CargoStatus, { bg: string; text: string }> = {
  active: { bg: "bg-green-100", text: "text-green-800" },
  booked: { bg: "bg-orange-100", text: "text-orange-800" },
  completed: { bg: "bg-gray-100", text: "text-gray-600" },
};

const orderStyle: Record<OrderStatus, { bg: string; text: string }> = {
  pending: { bg: "bg-yellow-100", text: "text-yellow-900" },
  accepted: { bg: "bg-blue-100", text: "text-blue-900" },
  in_transit: { bg: "bg-orange-100", text: "text-orange-900" },
  delivered: { bg: "bg-green-100", text: "text-green-900" },
  cancelled: { bg: "bg-red-100", text: "text-red-800" },
};

export function StatusBadge({
  status,
  kind = "order",
}: {
  status: CargoStatus | OrderStatus;
  kind?: "cargo" | "order";
}) {
  const s =
    kind === "cargo"
      ? cargoStyle[(status as CargoStatus) || "active"] || { bg: "bg-gray-100", text: "text-gray-700" }
      : orderStyle[(status as OrderStatus) || "pending"] || { bg: "bg-gray-100", text: "text-gray-700" };
  return (
    <View className={`px-3 py-1 rounded-full self-start ${s.bg}`}>
      <Text className={`text-xs font-medium capitalize ${s.text}`}>
        {String(status).replace("_", " ")}
      </Text>
    </View>
  );
}
