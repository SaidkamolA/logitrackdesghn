import { useCallback, useEffect, useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";
import { apiClient } from "@/services/apiClient";

interface AdminUser {
  id: string;
  name: string;
  role: string;
  status: string;
}

export function UsersScreen() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [search, setSearch] = useState("");

  const load = useCallback(async () => {
    try {
      const { data } = await apiClient.get<AdminUser[]>("/admin/users/", { params: { search } });
      setUsers(data);
    } catch {
      setUsers([]);
    }
  }, [search]);

  useEffect(() => {
    load();
  }, [load]);

  const patchStatus = async (id: string, status: string) => {
    await apiClient.patch(`/admin/users/${id}/`, { status });
    await load();
  };

  return (
    <FlatList
      className="flex-1 bg-gray-50"
      data={users}
      keyExtractor={(i) => i.id}
      contentContainerStyle={{ padding: 16 }}
      ListHeaderComponent={
        <TextInput
          className="bg-white rounded-2xl px-4 py-3 mb-3 text-brand-navy"
          placeholder="Search user"
          value={search}
          onChangeText={setSearch}
        />
      }
      renderItem={({ item }) => (
        <View className="bg-white rounded-2xl p-4 mb-3 shadow-sm">
          <Text className="font-semibold text-brand-navy">{item.name}</Text>
          <Text className="text-gray-600 mt-1 capitalize">
            {item.role} - {item.status}
          </Text>
          <View className="flex-row mt-3">
            <Pressable className="bg-green-600 rounded-xl px-4 py-2 mr-2" onPress={() => patchStatus(item.id, "approved")}>
              <Text className="text-white">Approve</Text>
            </Pressable>
            <Pressable className="bg-red-600 rounded-xl px-4 py-2" onPress={() => patchStatus(item.id, "suspended")}>
              <Text className="text-white">Suspend</Text>
            </Pressable>
          </View>
        </View>
      )}
    />
  );
}
