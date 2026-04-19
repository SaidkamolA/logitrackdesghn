import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, KeyboardAvoidingView, Platform, Text, TextInput, View } from "react-native";
import { MessageBubble } from "@/components/MessageBubble";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { apiClient } from "@/services/apiClient";
import { websocketManager } from "@/services/websocketManager";
import { useAuthStore } from "@/stores/authStore";
import type { ChatMessage } from "@/types";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { BuyerStackParamList } from "@/navigation/types";

type Props = NativeStackScreenProps<BuyerStackParamList, "ChatRoom">;

export function ChatRoomScreen({ route }: Props) {
  const { t } = useTranslation();
  const listRef = useRef<FlatList<ChatMessage>>(null);
  const [body, setBody] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const { orderId, cargoTitle } = route.params;
  const token = useAuthStore((s) => s.token || undefined);
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await apiClient.get<{ messages: ChatMessage[] }>(`/chat/${orderId}/`);
        const history = (data.messages || []).map((m) => ({
          ...m,
          sender_id: String((m as unknown as { sender_id?: string | number; sender?: string | number }).sender_id ?? (m as unknown as { sender?: string | number }).sender ?? ""),
          is_own:
            String(
              (m as unknown as { sender_id?: string | number; sender?: string | number }).sender_id ??
                (m as unknown as { sender?: string | number }).sender ??
                ""
            ) === String(user?.id),
        }));
        setMessages(history.reverse());
      } catch {
        setMessages([]);
      }
    })();

    const channel = `order_chat_${orderId}`;
    const unsub = websocketManager.connect(channel, token, (msg) => {
      const m = msg as ChatMessage;
      setMessages((prev) => [{ ...m, is_own: m.sender_id === user?.id }, ...prev]);
    });
    return () => unsub();
  }, [orderId, token, user?.id]);

  const send = () => {
    if (!body.trim()) return;
    const msg: ChatMessage = {
      id: String(Date.now()),
      order_id: orderId,
      sender_id: String(user?.id ?? "me"),
      sender_name: user?.full_name ?? "You",
      body: body.trim(),
      created_at: new Date().toISOString(),
      is_own: true,
    };
    websocketManager.send(`order_chat_${orderId}`, {
      type: "message",
      sender_id: msg.sender_id,
      body: msg.body,
      timestamp: msg.created_at,
    });
    apiClient
      .post("/chat/send/", {
        order_id: orderId,
        body: msg.body,
      })
      .catch(() => undefined);
    setMessages((prev) => [msg, ...prev]);
    setBody("");
    listRef.current?.scrollToOffset({ offset: 0, animated: true });
  };

  return (
    <KeyboardAvoidingView className="flex-1 bg-white" behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View className="px-4 py-3 border-b border-gray-100 flex-row items-center justify-between">
        <View>
          <Text className="text-brand-navy font-semibold">{cargoTitle || "Cargo chat"}</Text>
          <Text className="text-xs text-gray-500">order_chat_{orderId}</Text>
        </View>
        <StatusBadge status="in_transit" />
      </View>
      <FlatList
        ref={listRef}
        data={messages}
        inverted
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 12 }}
        renderItem={({ item }) => <MessageBubble message={item} />}
      />
      <View className="flex-row items-center p-3 border-t border-gray-100">
        <TextInput
          className="flex-1 border border-gray-200 rounded-2xl px-4 py-3 mr-2 text-brand-navy"
          value={body}
          onChangeText={setBody}
          placeholder={t("chat.placeholder")}
          placeholderTextColor="#94A3B8"
        />
        <View className="w-24">
          <PrimaryButton title={t("chat.send")} onPress={send} />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
