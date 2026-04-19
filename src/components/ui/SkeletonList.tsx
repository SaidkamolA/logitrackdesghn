import { View } from "react-native";

interface Props {
  rows?: number;
}

export function SkeletonList({ rows = 6 }: Props) {
  return (
    <View>
      {Array.from({ length: rows }).map((_, i) => (
        <View key={i} className="bg-gray-200 rounded-2xl h-[88px] mb-3 animate-pulse" />
      ))}
    </View>
  );
}
