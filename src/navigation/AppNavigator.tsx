import { Ionicons } from "@expo/vector-icons";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useHydration } from "@/hooks/useHydration";
import { useAuthStore } from "@/stores/authStore";
import type {
  AdminStackParamList,
  AdminTabParamList,
  AuthStackParamList,
  BuyerStackParamList,
  BuyerTabParamList,
  DriverStackParamList,
  DriverTabParamList,
  RootStackParamList,
  SupplierStackParamList,
  SupplierTabParamList,
} from "@/navigation/types";
import { OnboardingScreen } from "@/screens/auth/OnboardingScreen";
import { LoginScreen } from "@/screens/auth/LoginScreen";
import { RegisterScreen } from "@/screens/auth/RegisterScreen";
import { SupplierHomeScreen } from "@/screens/supplier/SupplierHomeScreen";
import { MyListingsScreen } from "@/screens/supplier/MyListingsScreen";
import { OrderRequestsScreen } from "@/screens/supplier/OrderRequestsScreen";
import { CreateCargoScreen } from "@/screens/supplier/CreateCargoScreen";
import { MarketplaceScreen } from "@/screens/buyer/MarketplaceScreen";
import { MyOrdersScreen } from "@/screens/buyer/MyOrdersScreen";
import { TrackingHubScreen } from "@/screens/buyer/TrackingHubScreen";
import { CargoDetailScreen } from "@/screens/buyer/CargoDetailScreen";
import { OrderDetailScreen } from "@/screens/buyer/OrderDetailScreen";
import { OrderTrackingScreen } from "@/screens/buyer/OrderTrackingScreen";
import { DriverHomeScreen } from "@/screens/driver/DriverHomeScreen";
import { AvailableOrdersScreen } from "@/screens/driver/AvailableOrdersScreen";
import { ActiveDeliveryScreen } from "@/screens/driver/ActiveDeliveryScreen";
import { DeliveryHistoryScreen } from "@/screens/driver/DeliveryHistoryScreen";
import { AdminDashboardScreen } from "@/screens/admin/AdminDashboardScreen";
import { UsersScreen } from "@/screens/admin/UsersScreen";
import { LiveMapScreen } from "@/screens/admin/LiveMapScreen";
import { AllOrdersScreen } from "@/screens/admin/AllOrdersScreen";
import { DriverApprovalScreen } from "@/screens/admin/DriverApprovalScreen";
import { ChatListScreen } from "@/screens/chat/ChatListScreen";
import { ChatRoomScreen } from "@/screens/chat/ChatRoomScreen";
import { ProfileScreen } from "@/screens/common/ProfileScreen";
import { navigationRef } from "@/navigation/navigationService";

const Root = createNativeStackNavigator<RootStackParamList>();
const Auth = createNativeStackNavigator<AuthStackParamList>();
const SupplierStack = createNativeStackNavigator<SupplierStackParamList>();
const BuyerStack = createNativeStackNavigator<BuyerStackParamList>();
const DriverStack = createNativeStackNavigator<DriverStackParamList>();
const AdminStack = createNativeStackNavigator<AdminStackParamList>();
const SupplierTabs = createBottomTabNavigator<SupplierTabParamList>();
const BuyerTabs = createBottomTabNavigator<BuyerTabParamList>();
const DriverTabs = createBottomTabNavigator<DriverTabParamList>();
const AdminTabs = createBottomTabNavigator<AdminTabParamList>();

function tabIcon(name: keyof typeof Ionicons.glyphMap) {
  return ({ color, size }: { color: string; size: number }) => <Ionicons name={name} color={color} size={size} />;
}

const tabScreenOptions = {
  headerShown: false,
  tabBarActiveTintColor: "#F97316",
  tabBarInactiveTintColor: "#64748B",
  tabBarStyle: { backgroundColor: "#fff", borderTopColor: "#1E3A5F22" },
};

function AuthNavigator() {
  return (
    <Auth.Navigator screenOptions={{ headerShown: false }}>
      <Auth.Screen name="Onboarding" component={OnboardingScreen} />
      <Auth.Screen name="Login" component={LoginScreen} />
      <Auth.Screen name="Register" component={RegisterScreen} />
    </Auth.Navigator>
  );
}

function SupplierTabsNavigator() {
  return (
    <SupplierTabs.Navigator screenOptions={tabScreenOptions}>
      <SupplierTabs.Screen name="SupplierHome" component={SupplierHomeScreen} options={{ title: "Home", tabBarIcon: tabIcon("home-outline") }} />
      <SupplierTabs.Screen name="MyListings" component={MyListingsScreen} options={{ title: "Listings", tabBarIcon: tabIcon("list-outline") }} />
      <SupplierTabs.Screen name="OrderRequests" component={OrderRequestsScreen} options={{ title: "Orders", tabBarIcon: tabIcon("cube-outline") }} />
      <SupplierTabs.Screen name="ChatList" component={ChatListScreen} options={{ title: "Chat", tabBarIcon: tabIcon("chatbubbles-outline") }} />
      <SupplierTabs.Screen name="Profile" component={ProfileScreen} options={{ title: "Profile", tabBarIcon: tabIcon("person-outline") }} />
    </SupplierTabs.Navigator>
  );
}

function BuyerTabsNavigator() {
  return (
    <BuyerTabs.Navigator screenOptions={tabScreenOptions}>
      <BuyerTabs.Screen name="Marketplace" component={MarketplaceScreen} options={{ title: "Marketplace", tabBarIcon: tabIcon("storefront-outline") }} />
      <BuyerTabs.Screen name="MyOrders" component={MyOrdersScreen} options={{ title: "MyOrders", tabBarIcon: tabIcon("receipt-outline") }} />
      <BuyerTabs.Screen name="TrackingHub" component={TrackingHubScreen} options={{ title: "Tracking", tabBarIcon: tabIcon("navigate-outline") }} />
      <BuyerTabs.Screen name="ChatList" component={ChatListScreen} options={{ title: "Chat", tabBarIcon: tabIcon("chatbubbles-outline") }} />
      <BuyerTabs.Screen name="Profile" component={ProfileScreen} options={{ title: "Profile", tabBarIcon: tabIcon("person-outline") }} />
    </BuyerTabs.Navigator>
  );
}

function DriverTabsNavigator() {
  return (
    <DriverTabs.Navigator screenOptions={tabScreenOptions}>
      <DriverTabs.Screen name="DriverHome" component={DriverHomeScreen} options={{ title: "Home", tabBarIcon: tabIcon("home-outline") }} />
      <DriverTabs.Screen name="AvailableOrders" component={AvailableOrdersScreen} options={{ title: "Available", tabBarIcon: tabIcon("briefcase-outline") }} />
      <DriverTabs.Screen name="ActiveDelivery" component={ActiveDeliveryScreen} options={{ title: "Delivery", tabBarIcon: tabIcon("car-outline") }} />
      <DriverTabs.Screen name="ChatList" component={ChatListScreen} options={{ title: "Chat", tabBarIcon: tabIcon("chatbubbles-outline") }} />
      <DriverTabs.Screen name="Profile" component={ProfileScreen} options={{ title: "Profile", tabBarIcon: tabIcon("person-outline") }} />
    </DriverTabs.Navigator>
  );
}

function AdminTabsNavigator() {
  return (
    <AdminTabs.Navigator screenOptions={tabScreenOptions}>
      <AdminTabs.Screen name="AdminDashboard" component={AdminDashboardScreen} options={{ title: "Dashboard", tabBarIcon: tabIcon("grid-outline") }} />
      <AdminTabs.Screen name="Users" component={UsersScreen} options={{ title: "Users", tabBarIcon: tabIcon("people-outline") }} />
      <AdminTabs.Screen name="LiveMap" component={LiveMapScreen} options={{ title: "LiveMap", tabBarIcon: tabIcon("map-outline") }} />
      <AdminTabs.Screen name="AllOrders" component={AllOrdersScreen} options={{ title: "Orders", tabBarIcon: tabIcon("document-text-outline") }} />
      <AdminTabs.Screen name="Profile" component={ProfileScreen} options={{ title: "Profile", tabBarIcon: tabIcon("person-outline") }} />
    </AdminTabs.Navigator>
  );
}

function SupplierNavigator() {
  return (
    <SupplierStack.Navigator>
      <SupplierStack.Screen name="SupplierTabs" component={SupplierTabsNavigator} options={{ headerShown: false }} />
      <SupplierStack.Screen name="CreateCargo" component={CreateCargoScreen} options={{ title: "Create cargo" }} />
      <SupplierStack.Screen name="ChatRoom" component={ChatRoomScreen} options={{ title: "Chat" }} />
    </SupplierStack.Navigator>
  );
}

function BuyerNavigator() {
  return (
    <BuyerStack.Navigator>
      <BuyerStack.Screen name="BuyerTabs" component={BuyerTabsNavigator} options={{ headerShown: false }} />
      <BuyerStack.Screen name="CargoDetail" component={CargoDetailScreen} options={{ title: "Cargo detail" }} />
      <BuyerStack.Screen name="OrderDetail" component={OrderDetailScreen} options={{ title: "Order detail" }} />
      <BuyerStack.Screen name="OrderTracking" component={OrderTrackingScreen} options={{ headerShown: false }} />
      <BuyerStack.Screen name="ChatRoom" component={ChatRoomScreen} options={{ title: "Chat" }} />
    </BuyerStack.Navigator>
  );
}

function DriverNavigator() {
  return (
    <DriverStack.Navigator>
      <DriverStack.Screen name="DriverTabs" component={DriverTabsNavigator} options={{ headerShown: false }} />
      <DriverStack.Screen name="OrderTracking" component={OrderTrackingScreen} options={{ headerShown: false }} />
      <DriverStack.Screen name="DeliveryHistory" component={DeliveryHistoryScreen} options={{ title: "History" }} />
      <DriverStack.Screen name="ChatRoom" component={ChatRoomScreen} options={{ title: "Chat" }} />
    </DriverStack.Navigator>
  );
}

function AdminNavigator() {
  return (
    <AdminStack.Navigator>
      <AdminStack.Screen name="AdminTabs" component={AdminTabsNavigator} options={{ headerShown: false }} />
      <AdminStack.Screen name="DriverApproval" component={DriverApprovalScreen} options={{ title: "Driver approval" }} />
    </AdminStack.Navigator>
  );
}

export function AppNavigator() {
  const hydrated = useHydration();
  const token = useAuthStore((s) => s.token);
  const role = useAuthStore((s) => s.role);

  if (!hydrated) return null;

  return (
    <NavigationContainer ref={navigationRef}>
      <Root.Navigator screenOptions={{ headerShown: false }}>
        {!token ? (
          <Root.Screen name="Auth" component={AuthNavigator} />
        ) : role === "supplier" ? (
          <Root.Screen name="Supplier" component={SupplierNavigator} />
        ) : role === "buyer" ? (
          <Root.Screen name="Buyer" component={BuyerNavigator} />
        ) : role === "driver" ? (
          <Root.Screen name="Driver" component={DriverNavigator} />
        ) : role === "admin" ? (
          <Root.Screen name="Admin" component={AdminNavigator} />
        ) : (
          <Root.Screen name="Auth" component={AuthNavigator} />
        )}
      </Root.Navigator>
    </NavigationContainer>
  );
}
