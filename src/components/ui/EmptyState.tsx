import type { ReactNode } from "react";
import { Text, View } from "react-native";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

interface Props {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  illustration?: ReactNode;
}

export function EmptyState({ title, subtitle, actionLabel, onAction, illustration }: Props) {
  return (
    <View className="flex-1 items-center justify-center px-8 py-12">
      {illustration}
      <Text className="text-lg font-semibold text-brand-navy text-center mt-4">{title}</Text>
      {subtitle ? (
        <Text className="text-gray-500 text-center mt-2">{subtitle}</Text>
      ) : null}
      {actionLabel && onAction ? (
        <View className="mt-6 w-full">
          <PrimaryButton title={actionLabel} onPress={onAction} />
        </View>
      ) : null}
    </View>
  );
}
