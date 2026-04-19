import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import type { UserRole } from "@/types";
import { hapticLight } from "@/utils/haptics";

const icons: Record<Exclude<UserRole, "admin">, keyof typeof Ionicons.glyphMap> = {
  supplier: "cube-outline",
  buyer: "cart-outline",
  driver: "car-outline",
};

interface Props {
  role: Exclude<UserRole, "admin">;
  label: string;
  selected: boolean;
  onSelect: () => void;
}

export function RoleCard({ role, label, selected, onSelect }: Props) {
  return (
    <Pressable
      onPress={async () => {
        await hapticLight();
        onSelect();
      }}
      className={`flex-1 m-1 p-4 rounded-2xl border-2 items-center ${
        selected ? "border-brand-orange bg-orange-50" : "border-gray-200 bg-white"
      }`}
    >
      <Ionicons name={icons[role]} size={28} color={selected ? "#F97316" : "#64748B"} />
      <Text
        className={`mt-2 text-sm font-medium text-center ${selected ? "text-brand-orange" : "text-brand-navy"}`}
      >
        {label}
      </Text>
    </Pressable>
  );
}
