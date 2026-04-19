import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, Switch, Text, View } from "react-native";
import { useAuthStore } from "@/stores/authStore";
import { setAppLanguage } from "@/i18n";

export function ProfileScreen() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const [push, setPush] = useState(true);

  const initials = (user?.full_name || "U")
    .split(" ")
    .map((x) => x[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <View className="flex-1 bg-gray-50 p-4">
      <View className="bg-white rounded-2xl p-4 shadow-sm">
        <View className="w-16 h-16 rounded-full bg-orange-100 items-center justify-center">
          <Text className="text-brand-orange text-xl font-bold">{initials}</Text>
        </View>
        <Text className="text-xl font-bold text-brand-navy mt-3">{user?.full_name || "User"}</Text>
        <Text className="text-gray-600 capitalize mt-1">{user?.role || "role"}</Text>
      </View>

      <View className="bg-white rounded-2xl p-4 mt-4 shadow-sm">
        <Pressable
          className="py-3 border-b border-gray-100"
          onPress={async () => {
            await setAppLanguage("uz");
          }}
        >
          <Text className="text-brand-navy">{t("profile.language")} - O'zbek</Text>
        </Pressable>
        <Pressable
          className="py-3 border-b border-gray-100"
          onPress={async () => {
            await setAppLanguage("ru");
          }}
        >
          <Text className="text-brand-navy">{t("profile.language")} - Русский</Text>
        </Pressable>
        <Pressable
          className="py-3 border-b border-gray-100"
          onPress={async () => {
            await setAppLanguage("en");
          }}
        >
          <Text className="text-brand-navy">{t("profile.language")} - English</Text>
        </Pressable>
        <View className="py-3 border-b border-gray-100 flex-row items-center justify-between">
          <Text className="text-brand-navy">{t("profile.push")}</Text>
          <Switch value={push} onValueChange={setPush} />
        </View>
        <Pressable
          className="py-3"
          onPress={async () => {
            await AsyncStorage.clear();
            await logout();
          }}
        >
          <Text className="text-red-600 font-semibold">{t("profile.logout")}</Text>
        </Pressable>
      </View>
    </View>
  );
}
