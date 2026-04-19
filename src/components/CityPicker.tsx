import { Ionicons } from "@expo/vector-icons";
import { Modal, Pressable, ScrollView, Text, View } from "react-native";
import { UZBEKISTAN_CITIES } from "@/constants/cities";
import type { UzbekistanCity } from "@/constants/cities";

interface Props {
  visible: boolean;
  title: string;
  value: UzbekistanCity | "";
  onSelect: (c: UzbekistanCity) => void;
  onClose: () => void;
}

export function CityPicker({ visible, title, value, onSelect, onClose }: Props) {
  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View className="flex-1 bg-black/40 justify-end">
        <View className="bg-white rounded-t-3xl p-4 max-h-[70%]">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-lg font-bold text-brand-navy">{title}</Text>
            <Pressable onPress={onClose} hitSlop={8}>
              <Ionicons name="close" size={24} color="#1E3A5F" />
            </Pressable>
          </View>
          <ScrollView>
            {UZBEKISTAN_CITIES.map((city) => (
              <Pressable
                key={city}
                onPress={() => {
                  onSelect(city);
                  onClose();
                }}
                className={`py-3 border-b border-gray-100 ${value === city ? "bg-orange-50" : ""}`}
              >
                <Text className="text-brand-navy text-base">{city}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
