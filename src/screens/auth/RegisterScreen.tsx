import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ActivityIndicator, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import type { AxiosError } from "axios";
import Toast from "react-native-toast-message";
import { RoleCard } from "@/components/RoleCard";
import { apiClient } from "@/services/apiClient";
import { useAuthStore } from "@/stores/authStore";
import type { User, UserRole } from "@/types";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { AuthStackParamList } from "@/navigation/types";

type Nav = NativeStackNavigationProp<AuthStackParamList, "Register">;

export function RegisterScreen({ navigation }: { navigation: Nav }) {
  const { t } = useTranslation();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Exclude<UserRole, "admin">>("buyer");
  const [terms, setTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedPhone = phone.trim();
    const normalizedPassword = password.trim();

    if (!fullName.trim() || !normalizedEmail || !normalizedPhone || !normalizedPassword) {
      Toast.show({ type: "error", text1: t("common.error"), text2: "Barcha maydonlarni to'ldiring" });
      return;
    }
    if (!terms) {
      Toast.show({ type: "error", text1: "Shartlarni qabul qiling" });
      return;
    }

    setLoading(true);
    try {
      const username = (fullName.trim() || normalizedEmail.split("@")[0]).replace(/\s+/g, "_").toLowerCase();
      await apiClient.post<User>(
        "/register/",
        {
          email: normalizedEmail,
          username,
          phone: normalizedPhone,
          password: normalizedPassword,
          role,
          preferred_language: "uz",
        }
      );

      // Backend register endpoint returns user object (without tokens),
      // so perform login immediately to obtain JWT tokens.
      const tokenRes = await apiClient.post<{ access: string; refresh: string }>(
        "/login/",
        { email: normalizedEmail, password: normalizedPassword }
      );
      const profileRes = await apiClient.get<User>("/profile/", {
        headers: { Authorization: `Bearer ${tokenRes.data.access}` },
      });
      await setAuth(tokenRes.data.access, tokenRes.data.refresh, profileRes.data);
      Toast.show({ type: "success", text1: "Akkaunt yaratildi" });
    } catch (error) {
      const apiError = error as AxiosError<{ detail?: string }>;
      Toast.show({ type: "error", text1: t("common.error"), text2: apiError.response?.data?.detail || "Register failed" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      className="flex-1 bg-gray-100"
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ flexGrow: 1, justifyContent: "center", paddingHorizontal: 16, paddingVertical: 24 }}
    >
      <View className="bg-white rounded-xl overflow-hidden shadow-sm">
        <View className="px-8 pt-10 pb-6 items-center bg-gray-50">
          <Text className="text-3xl font-black tracking-tight text-brand-navy">LogiTrack</Text>
          <Text className="text-sm text-gray-500 font-medium mt-2">Create your logistics account</Text>
        </View>

        <View className="px-8 pb-10">
          <Text className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-1">{t("auth.fullName")}</Text>
          <View className="flex-row items-center bg-gray-100 border-b-2 border-gray-200 px-3 rounded-t">
            <Ionicons name="person-outline" size={20} color="#64748B" />
            <TextInput
              className="flex-1 pl-2 pr-1 py-3 text-base text-brand-navy"
              value={fullName}
              placeholder="John Doe"
              placeholderTextColor="#94A3B8"
              onChangeText={setFullName}
            />
          </View>

          <Text className="text-xs font-semibold tracking-widest uppercase text-gray-500 mt-5 mb-1">Business Email</Text>
          <View className="flex-row items-center bg-gray-100 border-b-2 border-gray-200 px-3 rounded-t">
            <Ionicons name="mail-outline" size={20} color="#64748B" />
            <TextInput
              className="flex-1 pl-2 pr-1 py-3 text-base text-brand-navy"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              placeholder="john@company.com"
              placeholderTextColor="#94A3B8"
              onChangeText={setEmail}
            />
          </View>

          <Text className="text-xs font-semibold tracking-widest uppercase text-gray-500 mt-5 mb-1">Phone Number</Text>
          <View className="flex-row items-center bg-gray-100 border-b-2 border-gray-200 px-3 rounded-t">
            <Ionicons name="call-outline" size={20} color="#64748B" />
            <TextInput
              className="flex-1 pl-2 pr-1 py-3 text-base text-brand-navy"
              keyboardType="phone-pad"
              value={phone}
              placeholder="+998 90 123 45 67"
              placeholderTextColor="#94A3B8"
              onChangeText={setPhone}
            />
          </View>

          <Text className="text-xs font-semibold tracking-widest uppercase text-gray-500 mt-5 mb-1">{t("auth.password")}</Text>
          <View className="flex-row items-center bg-gray-100 border-b-2 border-gray-200 px-3 rounded-t">
            <Ionicons name="lock-closed-outline" size={20} color="#64748B" />
            <TextInput
              className="flex-1 pl-2 pr-1 py-3 text-base text-brand-navy"
              secureTextEntry
              value={password}
              placeholder="••••••••"
              placeholderTextColor="#94A3B8"
              onChangeText={setPassword}
            />
          </View>

          <Text className="text-xs font-semibold tracking-widest uppercase text-gray-500 mt-5 mb-2">Role</Text>
          <View className="flex-row">
            <RoleCard
              role="supplier"
              label={t("auth.roleSupplier")}
              selected={role === "supplier"}
              onSelect={() => setRole("supplier")}
            />
            <RoleCard
              role="buyer"
              label={t("auth.roleBuyer")}
              selected={role === "buyer"}
              onSelect={() => setRole("buyer")}
            />
            <RoleCard
              role="driver"
              label={t("auth.roleDriver")}
              selected={role === "driver"}
              onSelect={() => setRole("driver")}
            />
          </View>

          <Pressable className="flex-row items-start mt-5" onPress={() => setTerms(!terms)}>
            <View
              className={`w-5 h-5 rounded border mr-3 mt-0.5 items-center justify-center ${
                terms ? "bg-brand-navy border-brand-navy" : "border-gray-300"
              }`}
            >
              {terms ? <Ionicons name="checkmark" size={14} color="#FFFFFF" /> : null}
            </View>
            <Text className="text-gray-600 flex-1 text-sm">{t("auth.terms")}</Text>
          </Pressable>

          <Pressable
            className={`mt-6 rounded-lg py-4 flex-row justify-center items-center ${loading ? "bg-blue-300" : "bg-brand-navy"}`}
            onPress={onSubmit}
            disabled={loading}
          >
            {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text className="text-white font-bold text-base">Create Account</Text>}
            {!loading ? <Ionicons name="arrow-forward" size={18} color="#FFFFFF" style={{ marginLeft: 8 }} /> : null}
          </Pressable>

          <Pressable className="mt-6 items-center" onPress={() => navigation.goBack()}>
            <Text className="text-gray-500 text-sm">
              Already have an account? <Text className="text-brand-navy font-bold">{t("auth.login")}</Text>
            </Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}
