import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";
import { EmptyState } from "@/components/ui/EmptyState";
import { TruckLogo } from "@/components/TruckLogo";
import type { CompositeNavigationProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import type { BuyerStackParamList, BuyerTabParamList } from "@/navigation/types";

type Nav = CompositeNavigationProp<
  BottomTabNavigationProp<BuyerTabParamList, "TrackingHub">,
  NativeStackNavigationProp<BuyerStackParamList>
>;

/** Buyer tab: quick access to active tracking (links from active orders). */
export function TrackingHubScreen({ navigation }: { navigation: Nav }) {
  const { t } = useTranslation();
  return (
    <View className="flex-1 bg-gray-50">
      <EmptyState
        title={t("buyer.tracking")}
        subtitle="Open an in-transit order from My Orders to see live map."
        illustration={<TruckLogo size={100} />}
        actionLabel={t("buyer.myOrders")}
        onAction={() => navigation.navigate("MyOrders")}
      />
    </View>
  );
}
