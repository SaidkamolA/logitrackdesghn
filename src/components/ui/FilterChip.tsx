import { Pressable, Text } from "react-native";
import { hapticLight } from "@/utils/haptics";

interface Props {
  label: string;
  active: boolean;
  onPress: () => void;
}

export function FilterChip({ label, active, onPress }: Props) {
  return (
    <Pressable
      onPress={async () => {
        await hapticLight();
        onPress();
      }}
      className={`px-4 py-2 rounded-full mr-2 ${active ? "bg-brand-orange" : "bg-gray-200"}`}
    >
      <Text className={`text-sm font-medium ${active ? "text-white" : "text-brand-navy"}`}>
        {label}
      </Text>
    </Pressable>
  );
}
