import { useCallback, useEffect, useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { apiClient } from "@/services/apiClient";

interface PendingDriver {
  id: string;
  name: string;
  truck: string;
  capacity: string;
}

export function DriverApprovalScreen() {
  const [pending, setPending] = useState<PendingDriver[]>([]);

  const load = useCallback(async () => {
    try {
      const { data } = await apiClient.get<PendingDriver[]>("/admin/drivers/", {
        params: { approved: false },
      });
      setPending(data);
    } catch {
      setPending([]);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const approve = async (id: string) => {
    await apiClient.patch(`/admin/drivers/${id}/approve/`);
    await load();
  };

  const reject = async (id: string) => {
    await apiClient.patch(`/admin/drivers/${id}/reject/`);
    await load();
  };

  return (
    <FlatList
      className="flex-1 bg-gray-50"
      data={pending}
      keyExtractor={(i) => i.id}
      contentContainerStyle={{ padding: 16 }}
      renderItem={({ item }) => (
        <View className="bg-white rounded-2xl p-4 mb-3 shadow-sm">
          <Text className="font-semibold text-brand-navy">{item.name}</Text>
          <Text className="text-gray-600 mt-1">
            {item.truck} · {item.capacity}
          </Text>
          <View className="flex-row mt-3">
            <Pressable className="bg-green-600 rounded-xl px-4 py-2 mr-2" onPress={() => approve(item.id)}>
              <Text className="text-white">Approve</Text>
            </Pressable>
            <Pressable className="bg-red-600 rounded-xl px-4 py-2" onPress={() => reject(item.id)}>
              <Text className="text-white">Reject</Text>
            </Pressable>
          </View>
        </View>
      )}
    />
  );
}
