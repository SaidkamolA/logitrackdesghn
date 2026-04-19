import { Text, View } from "react-native";
import type { OrderStatus } from "@/types";

const STEPS: OrderStatus[] = ["pending", "accepted", "in_transit", "delivered"];

export function StatusTimeline({ status }: { status: OrderStatus }) {
  const idx = Math.max(
    0,
    STEPS.indexOf(status === "cancelled" ? "pending" : status)
  );

  return (
    <View className="py-4">
      <View className="flex-row items-center px-1">
        {STEPS.map((step, i) => (
          <View key={step} className="flex-row items-center flex-1">
            <View
              className={`w-3 h-3 rounded-full ${i <= idx ? "bg-brand-orange" : "bg-gray-300"}`}
            />
            {i < STEPS.length - 1 ? (
              <View
                className={`flex-1 h-0.5 mx-1 ${i < idx ? "bg-brand-orange" : "bg-gray-200"}`}
              />
            ) : null}
          </View>
        ))}
      </View>
      <View className="flex-row mt-2">
        {STEPS.map((step) => (
          <View key={step} className="flex-1">
            <Text className="text-[10px] text-center text-gray-600 capitalize">
              {step.replace("_", " ")}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
