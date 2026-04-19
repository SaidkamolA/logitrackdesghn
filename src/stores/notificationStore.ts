import { create } from "zustand";
import type { AppNotification } from "@/types";

interface NotificationState {
  items: AppNotification[];
  unreadCount: number;
  setNotifications: (n: AppNotification[]) => void;
  appendNotification: (n: AppNotification) => void;
  setUnreadCount: (count: number) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  items: [],
  unreadCount: 0,
  setNotifications: (items) =>
    set({
      items,
      unreadCount: items.filter((i) => !i.read).length,
    }),
  appendNotification: (n) =>
    set((s) => ({
      items: [n, ...s.items],
      unreadCount: s.unreadCount + (n.read ? 0 : 1),
    })),
  setUnreadCount: (unreadCount) => set({ unreadCount }),
  markRead: (id) => {
    const items = get().items.map((i) => (i.id === id ? { ...i, read: true } : i));
    set({
      items,
      unreadCount: items.filter((i) => !i.read).length,
    });
  },
  markAllRead: () =>
    set({
      items: get().items.map((i) => ({ ...i, read: true })),
      unreadCount: 0,
    }),
}));
