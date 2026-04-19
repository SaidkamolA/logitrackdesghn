import type { NavigatorScreenParams } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";

export type AuthStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  Register: undefined;
};

export type SupplierTabParamList = {
  SupplierHome: undefined;
  MyListings: undefined;
  OrderRequests: undefined;
  ChatList: undefined;
  Profile: undefined;
};

export type SupplierStackParamList = {
  SupplierTabs: NavigatorScreenParams<SupplierTabParamList>;
  CreateCargo: undefined;
  ChatRoom: { orderId: string; cargoTitle?: string };
};

export type BuyerTabParamList = {
  Marketplace: undefined;
  MyOrders: undefined;
  TrackingHub: undefined;
  ChatList: undefined;
  Profile: undefined;
};

export type BuyerStackParamList = {
  BuyerTabs: NavigatorScreenParams<BuyerTabParamList>;
  CargoDetail: { id: string };
  OrderDetail: { id: string };
  OrderTracking: { id: string };
  ChatRoom: { orderId: string; cargoTitle?: string };
};

export type DriverTabParamList = {
  DriverHome: undefined;
  AvailableOrders: undefined;
  ActiveDelivery: undefined;
  ChatList: undefined;
  Profile: undefined;
};

export type DriverStackParamList = {
  DriverTabs: NavigatorScreenParams<DriverTabParamList>;
  OrderTracking: { id: string };
  DeliveryHistory: undefined;
  ChatRoom: { orderId: string; cargoTitle?: string };
};

export type AdminTabParamList = {
  AdminDashboard: undefined;
  Users: undefined;
  LiveMap: undefined;
  AllOrders: undefined;
  Profile: undefined;
};

export type AdminStackParamList = {
  AdminTabs: NavigatorScreenParams<AdminTabParamList>;
  DriverApproval: undefined;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Supplier: NavigatorScreenParams<SupplierStackParamList>;
  Buyer: NavigatorScreenParams<BuyerStackParamList>;
  Driver: NavigatorScreenParams<DriverStackParamList>;
  Admin: NavigatorScreenParams<AdminStackParamList>;
};

export type AuthScreenProps<T extends keyof AuthStackParamList> = NativeStackScreenProps<
  AuthStackParamList,
  T
>;

export type BuyerTabProps<T extends keyof BuyerTabParamList> = BottomTabScreenProps<
  BuyerTabParamList,
  T
>;
