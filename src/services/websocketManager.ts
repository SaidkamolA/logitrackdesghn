import Constants from "expo-constants";

const wsBase =
  process.env.EXPO_PUBLIC_WS_URL ||
  Constants.expoConfig?.extra?.wsUrl ||
  "ws://192.168.0.100:8000";

type Handler = (data: unknown) => void;

interface ChannelState {
  ws: WebSocket | null;
  handlers: Set<Handler>;
  reconnectTimer: ReturnType<typeof setTimeout> | null;
  attempts: number;
  url: string;
}

class WebSocketManager {
  private channels = new Map<string, ChannelState>();

  private buildUrl(channel: string, token?: string): string {
    const base = wsBase.replace(/\/$/, "");
    const orderId = channel.replace(/^order_(chat|tracking)_/, "");
    const path =
      channel.startsWith("order_chat_")
        ? `/ws/chat/${orderId}/`
        : channel.startsWith("order_tracking_")
          ? `/ws/track/${orderId}/`
          : `/ws/${channel}/`;
    return `${base}${path}${token ? `?token=${encodeURIComponent(token)}` : ""}`;
  }

  connect(channel: string, token: string | undefined, onMessage: Handler): () => void {
    let state = this.channels.get(channel);
    if (!state) {
      state = {
        ws: null,
        handlers: new Set(),
        reconnectTimer: null,
        attempts: 0,
        url: this.buildUrl(channel, token),
      };
      this.channels.set(channel, state);
    }
    state.handlers.add(onMessage);
    this.openSocket(channel);
    return () => {
      state!.handlers.delete(onMessage);
      if (state!.handlers.size === 0) {
        this.disconnect(channel);
      }
    };
  }

  private openSocket(channel: string) {
    const state = this.channels.get(channel);
    if (!state) return;
    if (state.ws?.readyState === WebSocket.OPEN) return;

    if (state.reconnectTimer) {
      clearTimeout(state.reconnectTimer);
      state.reconnectTimer = null;
    }

    try {
      const ws = new WebSocket(state.url);
      state.ws = ws;

      ws.onopen = () => {
        state.attempts = 0;
      };

      ws.onmessage = (ev) => {
        try {
          const parsed = JSON.parse(ev.data as string);
          state.handlers.forEach((h) => h(parsed));
        } catch {
          state.handlers.forEach((h) => h(ev.data));
        }
      };

      ws.onerror = () => {
        this.scheduleReconnect(channel);
      };

      ws.onclose = () => {
        if (state.handlers.size > 0) {
          this.scheduleReconnect(channel);
        }
      };
    } catch {
      this.scheduleReconnect(channel);
    }
  }

  private scheduleReconnect(channel: string) {
    const state = this.channels.get(channel);
    if (!state || state.handlers.size === 0) return;

    const delay = Math.min(30000, 1000 * Math.pow(2, state.attempts));
    state.attempts += 1;

    if (state.reconnectTimer) clearTimeout(state.reconnectTimer);
    state.reconnectTimer = setTimeout(() => {
      state.reconnectTimer = null;
      if (state.ws) {
        try {
          state.ws.close();
        } catch {
          /* noop */
        }
        state.ws = null;
      }
      this.openSocket(channel);
    }, delay);
  }

  send(channel: string, payload: Record<string, unknown>) {
    const state = this.channels.get(channel);
    if (state?.ws?.readyState === WebSocket.OPEN) {
      state.ws.send(JSON.stringify(payload));
    }
  }

  disconnect(channel: string) {
    const state = this.channels.get(channel);
    if (!state) return;
    if (state.reconnectTimer) {
      clearTimeout(state.reconnectTimer);
      state.reconnectTimer = null;
    }
    state.handlers.clear();
    if (state.ws) {
      try {
        state.ws.close();
      } catch {
        /* noop */
      }
      state.ws = null;
    }
    this.channels.delete(channel);
  }

  disconnectAll() {
    [...this.channels.keys()].forEach((c) => this.disconnect(c));
  }
}

export const websocketManager = new WebSocketManager();
