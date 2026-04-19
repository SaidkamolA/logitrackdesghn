import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import Toast from "react-native-toast-message";
import { CityPicker } from "@/components/CityPicker";
import { FilterChip } from "@/components/ui/FilterChip";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import type { UzbekistanCity } from "@/constants/cities";
import type { CargoType } from "@/types";
import { apiClient } from "@/services/apiClient";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { SupplierStackParamList } from "@/navigation/types";

type Nav = NativeStackNavigationProp<SupplierStackParamList, "CreateCargo">;

const types: CargoType[] = ["agriculture", "construction", "industrial", "other"];

export function CreateCargoScreen({ navigation }: { navigation: Nav }) {
  const { t } = useTranslation();
  const [title, setTitle] = useState("");
  const [weight, setWeight] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [cargoType, setCargoType] = useState<CargoType>("agriculture");
  const [fromCity, setFromCity] = useState<UzbekistanCity | "">("");
  const [toCity, setToCity] = useState<UzbekistanCity | "">("");
  const [picker, setPicker] = useState<"from" | "to" | null>(null);
  const [loading, setLoading] = useState(false);

  const publish = async () => {
    setLoading(true);
    try {
      await apiClient.post("/cargo/", {
        title,
        weight_kg: Number(weight),
        price: Number(price),
        description,
        cargo_type: cargoType,
        from_location: fromCity,
        to_location: toCity,
      });
      Toast.show({ type: "success", text1: t("supplier.publish"), text2: "OK" });
      navigation.navigate("SupplierTabs", { screen: "MyListings" });
    } catch {
      Toast.show({ type: "error", text1: t("common.error") });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white" contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <Text className="text-xl font-bold text-brand-navy mb-4">{t("supplier.createCargo")}</Text>

      <Text className="text-brand-navy mb-1">{t("supplier.cargoTitle")}</Text>
      <TextInput
        className="border border-gray-200 rounded-2xl px-4 py-3 mb-3 text-brand-navy"
        value={title}
        onChangeText={setTitle}
      />

      <Text className="text-brand-navy mb-1">{t("supplier.weight")}</Text>
      <TextInput
        className="border border-gray-200 rounded-2xl px-4 py-3 mb-3 text-brand-navy"
        keyboardType="numeric"
        value={weight}
        onChangeText={setWeight}
      />

      <Text className="text-brand-navy mb-1">{t("supplier.price")}</Text>
      <TextInput
        className="border border-gray-200 rounded-2xl px-4 py-3 mb-3 text-brand-navy"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      <Text className="text-brand-navy mb-2">{t("supplier.cargoType")}</Text>
      <View className="flex-row flex-wrap mb-3">
        {types.map((ct) => (
          <FilterChip
            key={ct}
            label={ct}
            active={cargoType === ct}
            onPress={() => setCargoType(ct)}
          />
        ))}
      </View>

      <Pressable
        className="border border-gray-200 rounded-2xl px-4 py-3 mb-2"
        onPress={() => setPicker("from")}
      >
        <Text className="text-gray-500 text-xs">{t("supplier.from")}</Text>
        <Text className="text-brand-navy">{fromCity || "—"}</Text>
      </Pressable>
      <Pressable
        className="border border-gray-200 rounded-2xl px-4 py-3 mb-3"
        onPress={() => setPicker("to")}
      >
        <Text className="text-gray-500 text-xs">{t("supplier.to")}</Text>
        <Text className="text-brand-navy">{toCity || "—"}</Text>
      </Pressable>

      <Text className="text-brand-navy mb-1">{t("supplier.description")}</Text>
      <TextInput
        className="border border-gray-200 rounded-2xl px-4 py-3 mb-6 text-brand-navy min-h-[100px]"
        multiline
        value={description}
        onChangeText={setDescription}
      />

      <PrimaryButton title={t("supplier.publish")} loading={loading} onPress={publish} />

      <CityPicker
        visible={picker === "from"}
        title={t("supplier.from")}
        value={fromCity}
        onSelect={(c) => setFromCity(c)}
        onClose={() => setPicker(null)}
      />
      <CityPicker
        visible={picker === "to"}
        title={t("supplier.to")}
        value={toCity}
        onSelect={(c) => setToCity(c)}
        onClose={() => setPicker(null)}
      />
    </ScrollView>
  );
}
