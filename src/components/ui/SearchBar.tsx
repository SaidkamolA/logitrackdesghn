import { Ionicons } from "@expo/vector-icons";
import { TextInput, View } from "react-native";

interface Props {
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChangeText, placeholder = "" }: Props) {
  return (
    <View className="flex-row items-center bg-gray-100 rounded-2xl px-3 py-2 mb-3">
      <Ionicons name="search" size={20} color="#64748B" />
      <TextInput
        className="flex-1 ml-2 text-base text-brand-navy"
        placeholder={placeholder}
        placeholderTextColor="#94A3B8"
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}
