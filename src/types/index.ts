export type UserRole = "supplier" | "buyer" | "driver" | "admin";

export interface User {
  id: string;
  email: string;
  full_name: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  role: UserRole;
  rating?: number;
  completed_orders?: number;
  avatar_url?: string;
}

export type CargoType = "agriculture" | "construction" | "industrial" | "other";

export type CargoStatus = "active" | "booked" | "completed" | "open" | "assigned" | "closed";

export interface Cargo {
  id: string;
  title: string;
  description?: string;
  weight_kg: number;
  price: number;
  price_uzs?: number;
  cargo_type: CargoType;
  from_location: string;
  to_location: string;
  status: CargoStatus;
  supplier_id?: string;
  supplier_name?: string;
  supplier_rating?: number;
  created_at?: string;
}

export type OrderStatus = "pending" | "accepted" | "in_transit" | "delivered" | "cancelled";

export interface Order {
  id: string;
  cargo_id: string;
  cargo?: number;
  cargo_title?: string;
  buyer_name?: string;
  supplier_name?: string;
  status: OrderStatus;
  price?: number;
  suggested_price_uzs?: number;
  agreed_price_uzs?: number;
  created_at?: string;
  driver_id?: string;
  driver_name?: string;
  driver_phone?: string;
  truck_details?: string;
  from_location?: string;
  to_location?: string;
  weight_kg?: number;
}

export interface ChatMessage {
  id: string;
  order_id: string;
  sender_id: string;
  sender_name: string;
  body: string;
  created_at: string;
  is_own?: boolean;
}

export interface AppNotification {
  id: string;
  type: "order" | "truck" | "check" | "message" | "system";
  title: string;
  body: string;
  read: boolean;
  created_at: string;
}

export interface TrackingPayload {
  latitude: number;
  longitude: number;
  timestamp: number;
}

export interface AnalyticsSummary {
  active_listings: number;
  total_orders: number;
  total_revenue: number;
}

export interface AdminMetric {
  label: string;
  value: string | number;
  trend?: "up" | "down" | "flat";
}

export interface DriverMarker {
  id: string;
  latitude: number;
  longitude: number;
  status: "in_transit" | "delivered" | "idle";
  driver_name?: string;
  order_id?: string;
  cargo_title?: string;
}
