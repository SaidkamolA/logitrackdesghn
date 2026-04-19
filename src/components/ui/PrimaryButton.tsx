import { ActivityIndicator, Pressable, Text } from "react-native";
import { hapticLight } from "@/utils/haptics";

interface Props {
  title: string;
  onPress: () => void;
  loading?: boolean;
  variant?: "orange" | "outline";
  className?: string;
}

export function PrimaryButton({
  title,
  onPress,
  loading,
  variant = "orange",
  className = "",
}: Props) {
  return (
    <Pressable
      className={`rounded-2xl py-4 px-6 items-center justify-center ${
        variant === "orange" ? "bg-brand-orange" : "border border-brand-navy bg-white"
      } ${className}`}
      onPress={async () => {
        await hapticLight();
        onPress();
      }}
      disabled={loading}
    >
      {loading ? (
        <ActivityIndicator color={variant === "orange" ? "#fff" : "#1E3A5F"} />
      ) : (
        <Text
          className={`font-semibold text-base ${variant === "orange" ? "text-white" : "text-brand-navy"}`}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
}
