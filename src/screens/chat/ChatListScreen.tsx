import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, Pressable, Text, View } from "react-native";
import { apiClient } from "@/services/apiClient";

interface Room {
  order_id: string;
  cargo_title: string;
  unread_count: number;
}

export function ChatListScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const [items, setItems] = useState<Room[]>([]);

  const load = useCallback(async () => {
    try {
      const { data } = await apiClient.get<Room[]>("/chat/rooms/", { params: { user: "me" } });
      setItems(data);
    } catch {
      setItems([]);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  return (
    <FlatList
      className="flex-1 bg-gray-50"
      data={items}
      keyExtractor={(i) => i.order_id}
      contentContainerStyle={{ padding: 16 }}
      renderItem={({ item }) => (
        <Pressable
          className="bg-white rounded-2xl p-4 mb-3 shadow-sm flex-row items-center justify-between"
          onPress={() =>
            navigation.navigate("ChatRoom", { orderId: item.order_id, cargoTitle: item.cargo_title })
          }
        >
          <View>
            <Text className="font-semibold text-brand-navy">{item.cargo_title}</Text>
            <Text className="text-gray-500 text-sm mt-1">order_chat_{item.order_id}</Text>
          </View>
          {!!item.unread_count && (
            <View className="bg-brand-orange rounded-full min-w-6 h-6 items-center justify-center px-2">
              <Text className="text-white text-xs font-bold">{item.unread_count}</Text>
            </View>
          )}
        </Pressable>
      )}
      ListEmptyComponent={<Text className="text-center text-gray-500 mt-10">{t("notifications.empty")}</Text>}
    />
  );
}
