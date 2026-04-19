import * as Location from "expo-location";
import { useCallback, useEffect, useRef, useState } from "react";
import type { LocationObject } from "expo-location";

export function useDriverLocation(enabled: boolean, intervalMs = 5000) {
  const [position, setPosition] = useState<LocationObject | null>(null);
  const [error, setError] = useState<string | null>(null);
  const sub = useRef<Location.LocationSubscription | null>(null);

  const requestPermission = useCallback(async () => {
    const fg = await Location.requestForegroundPermissionsAsync();
    if (fg.status !== "granted") {
      setError("foreground_denied");
      return false;
    }
    const bg = await Location.requestBackgroundPermissionsAsync();
    if (bg.status !== "granted") {
      /* still allow foreground tracking */
    }
    return true;
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!enabled) return;
      const ok = await requestPermission();
      if (!ok || cancelled) return;
      sub.current = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: intervalMs,
          distanceInterval: 10,
        },
        (loc) => setPosition(loc)
      );
    })();
    return () => {
      cancelled = true;
      sub.current?.remove();
      sub.current = null;
    };
  }, [enabled, intervalMs, requestPermission]);

  return { position, error, requestPermission };
}
