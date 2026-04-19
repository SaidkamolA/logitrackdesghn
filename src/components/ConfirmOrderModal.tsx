import { Modal, Text, View } from "react-native";
import type { Cargo } from "@/types";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

interface Props {
  visible: boolean;
  cargo: Cargo | null;
  loading?: boolean;
  onConfirm: () => void;
  onClose: () => void;
  title: string;
  confirmLabel: string;
}

export function ConfirmOrderModal({
  visible,
  cargo,
  loading,
  onConfirm,
  onClose,
  title,
  confirmLabel,
}: Props) {
  if (!cargo) return null;
  const price = Number((cargo as unknown as { price?: number; price_uzs?: number }).price ?? (cargo as unknown as { price_uzs?: number }).price_uzs ?? 0);
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View className="flex-1 bg-black/50 justify-center px-6">
        <View className="bg-white rounded-2xl p-5">
          <Text className="text-lg font-bold text-brand-navy mb-2">{title}</Text>
          <Text className="text-brand-navy font-semibold">{cargo.title}</Text>
          <Text className="text-gray-600 mt-1">
            {cargo.from_location} → {cargo.to_location}
          </Text>
          <Text className="text-gray-600 mt-2">{cargo.weight_kg} kg</Text>
          <Text className="text-brand-orange font-bold text-xl mt-3">
            {price.toLocaleString()} UZS
          </Text>
          <View className="mt-5">
            <PrimaryButton title={confirmLabel} loading={loading} onPress={onConfirm} />
          </View>
          <View className="mt-3">
            <PrimaryButton title="Cancel" variant="outline" onPress={onClose} />
          </View>
        </View>
      </View>
    </Modal>
  );
}
