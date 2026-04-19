import { Text, View } from "react-native";

interface Props {
  label: string;
  value: string | number;
}

export function StatCard({ label, value }: Props) {
  return (
    <View className="flex-1 bg-white rounded-2xl shadow-sm p-4 mx-1">
      <Text className="text-xs text-gray-500 mb-1">{label}</Text>
      <Text className="text-lg font-bold text-brand-navy">{value}</Text>
    </View>
  );
}
