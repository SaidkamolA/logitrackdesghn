import { useEffect, useState } from "react";
import { useAuthStore } from "@/stores/authStore";

export function useHydration(): boolean {
  const [hydrated, setHydrated] = useState(useAuthStore.persist.hasHydrated);

  useEffect(() => {
    const unsub = useAuthStore.persist.onFinishHydration(() => setHydrated(true));
    if (!useAuthStore.persist.hasHydrated()) {
      useAuthStore.persist.rehydrate();
    }
    return unsub;
  }, []);

  return hydrated;
}
