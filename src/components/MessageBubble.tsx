import { Text, View } from "react-native";
import type { ChatMessage } from "@/types";

export function MessageBubble({ message }: { message: ChatMessage }) {
  const own = message.is_own;
  return (
    <View className={`mb-3 max-w-[85%] ${own ? "self-end items-end" : "self-start items-start"}`}>
      {!own ? (
        <Text className="text-xs text-gray-500 mb-1">{message.sender_name}</Text>
      ) : null}
      <View className={`rounded-2xl px-4 py-2 ${own ? "bg-brand-orange" : "bg-gray-200"}`}>
        <Text className={`text-base ${own ? "text-white" : "text-brand-navy"}`}>{message.body}</Text>
      </View>
      <Text className="text-[11px] text-gray-400 mt-1">
        {new Date(message.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
      </Text>
    </View>
  );
}
