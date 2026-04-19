import { create } from "zustand";
import type { Cargo, CargoType } from "@/types";

interface CargoState {
  listings: Cargo[];
  filters: { search: string; cargo_type: CargoType | "all" };
  setListings: (c: Cargo[]) => void;
  setFilters: (f: Partial<CargoState["filters"]>) => void;
}

export const useCargoStore = create<CargoState>((set) => ({
  listings: [],
  filters: { search: "", cargo_type: "all" },
  setListings: (listings) => set({ listings }),
  setFilters: (f) => set((s) => ({ filters: { ...s.filters, ...f } })),
}));
