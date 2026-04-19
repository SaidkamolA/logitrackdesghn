import { create } from "zustand";
import type { Order } from "@/types";

interface OrderState {
  orders: Order[];
  activeOrder: Order | null;
  setOrders: (o: Order[]) => void;
  setActiveOrder: (o: Order | null) => void;
}

export const useOrderStore = create<OrderState>((set) => ({
  orders: [],
  activeOrder: null,
  setOrders: (orders) => set({ orders }),
  setActiveOrder: (activeOrder) => set({ activeOrder }),
}));
