import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import type { AxiosError } from "axios";
import Toast from "react-native-toast-message";
import { apiClient } from "@/services/apiClient";
import { registerForPushNotificationsAsync } from "@/services/NotificationService";
import { useAuthStore } from "@/stores/authStore";
import type { User } from "@/types";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { AuthStackParamList } from "@/navigation/types";

type Nav = NativeStackNavigationProp<AuthStackParamList, "Login">;

export function LoginScreen({ navigation }: { navigation: Nav }) {
  const { t } = useTranslation();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secure, setSecure] = useState(true);
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedPassword = password.trim();
    if (!normalizedEmail || !normalizedPassword) {
      Toast.show({ type: "error", text1: t("common.error"), text2: "Email va parolni kiriting" });
      return;
    }

    setLoading(true);
    try {
      const tokenRes = await apiClient.post<{ access: string; refresh: string }>(
        "/login/",
        { email: normalizedEmail, password: normalizedPassword }
      );
      const profileRes = await apiClient.get<User>("/profile/", {
        headers: { Authorization: `Bearer ${tokenRes.data.access}` },
      });

      await setAuth(tokenRes.data.access, tokenRes.data.refresh, profileRes.data);
      await registerForPushNotificationsAsync();
      Toast.show({ type: "success", text1: "Muvaffaqiyatli kirildi" });
    } catch (error) {
      const apiError = error as AxiosError<{ detail?: string }>;
      Toast.show({
        type: "error",
        text1: t("common.error"),
        text2: apiError.response?.data?.detail || "Login failed",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView className="flex-1 bg-gray-100" behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center", paddingHorizontal: 16, paddingVertical: 24 }}
      >
        <View className="w-full">
          <View className="bg-white rounded-xl px-8 py-10 overflow-hidden shadow-sm">
            <View className="absolute top-0 left-0 right-0 h-2 bg-brand-navy" />

            <View className="items-center mb-10">
              <View className="w-16 h-16 bg-brand-navy rounded-lg flex items-center justify-center mb-4">
                <Ionicons name="bus" size={30} color="#FFFFFF" />
              </View>
              <Text className="text-3xl font-black tracking-tight text-brand-navy">LogiTrack</Text>
              <Text className="text-gray-500 mt-2 text-sm">Sign in to your logistics dashboard</Text>
            </View>

            <Text className="text-brand-navy text-sm font-medium mb-2">Email Address</Text>
            <View className="relative rounded-lg bg-gray-100 flex-row items-center px-3">
              <Ionicons name="mail-outline" size={20} color="#6B7280" />
              <TextInput
                className="flex-1 pl-2 pr-1 py-3 text-brand-navy"
                autoCapitalize="none"
                keyboardType="email-address"
                placeholder="driver@logitrack.com"
                placeholderTextColor="#9CA3AF"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            <View className="flex-row items-center justify-between mt-4 mb-2">
              <Text className="text-brand-navy text-sm font-medium">Password</Text>
              <Pressable>
                <Text className="text-brand-navy text-sm font-medium">Forgot Password?</Text>
              </Pressable>
            </View>
            <View className="relative rounded-lg bg-gray-100 flex-row items-center px-3">
              <Ionicons name="lock-closed-outline" size={20} color="#6B7280" />
              <TextInput
                className="flex-1 pl-2 pr-1 py-3 text-brand-navy"
                secureTextEntry={secure}
                placeholder="••••••••"
                placeholderTextColor="#9CA3AF"
                value={password}
                onChangeText={setPassword}
              />
              <Pressable onPress={() => setSecure(!secure)} hitSlop={8}>
                <Ionicons name={secure ? "eye-off-outline" : "eye-outline"} size={20} color="#6B7280" />
              </Pressable>
            </View>

            <Pressable
              className={`mt-6 rounded-lg py-3.5 flex-row justify-center items-center ${loading ? "bg-blue-300" : "bg-brand-navy"}`}
              onPress={onSubmit}
              disabled={loading}
            >
              {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text className="text-white font-bold">Login</Text>}
              {!loading ? <Ionicons name="arrow-forward" size={18} color="#FFFFFF" style={{ marginLeft: 8 }} /> : null}
            </Pressable>

            <View className="mt-8 relative items-center justify-center">
              <View className="absolute left-0 right-0 h-px bg-gray-200" />
              <View className="bg-white px-3">
                <Text className="text-xs text-gray-400 uppercase tracking-wider">Or continue with</Text>
              </View>
            </View>

            <View className="mt-6 flex-row">
              <Pressable className="flex-1 mr-2 bg-gray-100 rounded-lg py-3 flex-row items-center justify-center">
                <Ionicons name="logo-google" size={18} color="#EA4335" />
                <Text className="ml-2 text-gray-700 font-medium text-sm">Google</Text>
              </Pressable>
              <Pressable className="flex-1 ml-2 bg-gray-100 rounded-lg py-3 flex-row items-center justify-center">
                <Ionicons name="logo-apple" size={18} color="#111827" />
                <Text className="ml-2 text-gray-700 font-medium text-sm">Apple</Text>
              </Pressable>
            </View>

            <View className="mt-6 items-center">
              <Pressable onPress={() => navigation.navigate("Register")}>
                <Text className="text-brand-orange font-semibold">{t("auth.register")}</Text>
              </Pressable>
            </View>
          </View>

          <View className="mt-6 flex-row justify-center items-center">
            <Pressable>
              <Text className="text-gray-500 text-sm">Privacy Policy</Text>
            </Pressable>
            <Text className="mx-2 text-gray-400">•</Text>
            <Pressable>
              <Text className="text-gray-500 text-sm">Terms of Service</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
