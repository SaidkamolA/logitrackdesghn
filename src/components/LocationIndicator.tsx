import { useEffect, useRef } from "react";
import { Animated, View } from "react-native";

export function LocationIndicator() {
  const pulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.4, duration: 800, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  return (
    <View className="flex-row items-center">
      <Animated.View style={{ transform: [{ scale: pulse }] }}>
        <View className="w-3 h-3 rounded-full bg-green-500" />
      </Animated.View>
      <View className="w-2" />
    </View>
  );
}
