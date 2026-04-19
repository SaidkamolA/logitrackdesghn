import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";
import type { AdminMetric } from "@/types";

export function MetricCard({ metric }: { metric: AdminMetric }) {
  const trendIcon =
    metric.trend === "up" ? "trending-up" : metric.trend === "down" ? "trending-down" : "remove";

  return (
    <View className="bg-white rounded-2xl shadow-sm p-4 flex-1 m-1">
      <Text className="text-gray-500 text-sm">{metric.label}</Text>
      <Text className="text-2xl font-bold text-brand-navy mt-1">{metric.value}</Text>
      {metric.trend ? (
        <View className="flex-row items-center mt-2">
          <Ionicons
            name={trendIcon}
            size={16}
            color={metric.trend === "up" ? "#16A34A" : metric.trend === "down" ? "#DC2626" : "#94A3B8"}
          />
        </View>
      ) : null}
    </View>
  );
}
