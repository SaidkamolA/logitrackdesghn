import { Ionicons } from "@expo/vector-icons";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Dimensions,
  FlatList,
  Image,
  ListRenderItem,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  Text,
  View,
} from "react-native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { AuthStackParamList } from "@/navigation/types";

const { width } = Dimensions.get("window");

type Nav = NativeStackNavigationProp<AuthStackParamList, "Onboarding">;

type Slide = {
  id: number;
  title: string;
  body: string;
  image: string;
};

export function OnboardingScreen({ navigation }: { navigation: Nav }) {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const listRef = useRef<FlatList<Slide>>(null);

  const slides: Slide[] = [
    {
      id: 0,
      title: "Global Logistics, Simplified.",
      body: "Navigate the complexities of global supply chains with unprecedented clarity and control. Your shipments, synchronized.",
      image:
        "https://images.unsplash.com/photo-1578574577315-3fbeb0cecdc2?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 1,
      title: "Real-time Tracking, Always.",
      body: "Track every shipment live on the map and get status updates instantly from pickup to delivery.",
      image:
        "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 2,
      title: "Manage Cargo Anywhere.",
      body: "Create listings, accept orders, and communicate with drivers and buyers from one mobile dashboard.",
      image:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = e.nativeEvent.contentOffset.x;
    setIndex(Math.round(x / width));
  };

  const onContinue = () => {
    if (index < slides.length - 1) {
      listRef.current?.scrollToOffset({ offset: (index + 1) * width, animated: true });
      return;
    }
    navigation.replace("Login");
  };

  const renderItem: ListRenderItem<Slide> = ({ item }) => {
    return (
      <View style={{ width }} className="h-full px-6 pt-24 pb-40 items-center justify-center">
        <View className="w-full max-w-lg rounded-xl overflow-hidden bg-white p-4 shadow-sm">
          <View className="rounded-xl overflow-hidden h-60 bg-gray-100">
            <Image source={{ uri: item.image }} resizeMode="cover" className="w-full h-full" />
          </View>
        </View>
        <View className="mt-10 px-2">
          <Text className="text-3xl font-bold text-brand-navy text-center tracking-tight">{item.title}</Text>
          <Text className="text-gray-600 text-center mt-4 text-base leading-6">{item.body}</Text>
        </View>
      </View>
    );
  };

  return (
    <View className="flex-1 bg-gray-50">
      <View className="absolute top-0 left-0 right-0 z-20 px-6 py-4 pt-14 flex-row items-center justify-between">
        <View className="flex-row items-center">
          <Ionicons name="bus" size={28} color="#1E3A8A" />
          <Text className="ml-2 text-xl font-black text-brand-navy">LogiTrack</Text>
        </View>
        <Pressable onPress={() => navigation.replace("Login")} className="px-4 py-2 rounded-full">
          <Text className="text-brand-navy font-medium text-sm">Skip</Text>
        </Pressable>
      </View>

      <FlatList
        ref={listRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(i) => String(i.id)}
        renderItem={renderItem}
        onScroll={onScroll}
        scrollEventThrottle={16}
      />

      <View className="absolute left-0 right-0 bottom-0 px-6 pt-6 pb-12 bg-white">
        <View className="flex-row justify-center mb-8">
          {slides.map((slide, dotIndex) => (
            <View
              key={slide.id}
              className={`${dotIndex === index ? "w-8 bg-brand-navy" : "w-2 bg-gray-300"} h-2 rounded-full mx-1`}
            />
          ))}
        </View>

        <Pressable
          onPress={onContinue}
          className="w-full bg-brand-navy rounded-xl py-4 px-6 flex-row items-center justify-center"
        >
          <Text className="text-white font-semibold text-base">
            {index === slides.length - 1 ? t("onboarding.start") : "Continue"}
          </Text>
          <Ionicons name="arrow-forward" size={18} color="#FFFFFF" style={{ marginLeft: 8 }} />
        </Pressable>
      </View>
    </View>
  );
}
