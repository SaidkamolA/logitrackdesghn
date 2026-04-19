import Svg, { Path, Rect, Circle } from "react-native-svg";

/** Simple truck + brand mark for onboarding / empty states */
export function TruckLogo({ size = 120 }: { size?: number }) {
  const h = size * 0.7;
  return (
    <Svg width={size} height={h} viewBox="0 0 120 84">
      <Rect x="8" y="24" width="72" height="36" rx="6" fill="#1E3A5F" />
      <Path d="M80 40 L104 40 L112 52 L112 60 L80 60 Z" fill="#F97316" />
      <Circle cx="32" cy="64" r="8" fill="#111827" />
      <Circle cx="72" cy="64" r="8" fill="#111827" />
      <Rect x="14" y="30" width="28" height="14" rx="2" fill="#E0F2FE" opacity={0.35} />
    </Svg>
  );
}
