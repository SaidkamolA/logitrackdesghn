import { useCallback, useState } from "react";
import { apiClient } from "@/services/apiClient";
import type { Order } from "@/types";

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = useCallback(async (params?: Record<string, unknown>) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await apiClient.get<Order[]>("/order/", { params });
      setOrders(data);
      return data;
    } catch (e: any) {
      const detail = e?.response?.data?.detail || e?.message || "Failed";
      setError(detail);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const patchOrderStatus = useCallback(async (id: string, status: string) => {
    await apiClient.patch(`/order/${id}/`, { status });
  }, []);

  const acceptOrder = useCallback(async (orderId: string) => {
    await apiClient.post("/order/accept/", { order_id: orderId });
  }, []);

  return { orders, loading, error, fetchOrders, patchOrderStatus, acceptOrder };
}
