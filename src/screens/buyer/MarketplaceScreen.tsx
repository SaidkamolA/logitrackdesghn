import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, RefreshControl, View } from "react-native";
import { CargoCard } from "@/components/CargoCard";
import { FilterChip } from "@/components/ui/FilterChip";
import { SearchBar } from "@/components/ui/SearchBar";
import { SkeletonList } from "@/components/ui/SkeletonList";
import { apiClient } from "@/services/apiClient";
import { useCargoStore } from "@/stores/cargoStore";
import { extractList } from "@/utils/api";
import type { Cargo, CargoType } from "@/types";
import type { CompositeNavigationProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import type { BuyerStackParamList, BuyerTabParamList } from "@/navigation/types";

type Nav = CompositeNavigationProp<
  BottomTabNavigationProp<BuyerTabParamList, "Marketplace">,
  NativeStackNavigationProp<BuyerStackParamList>
>;

const types: (CargoType | "all")[] = ["all", "agriculture", "construction", "industrial", "other"];

export function MarketplaceScreen({ navigation }: { navigation: Nav }) {
  const { t } = useTranslation();
  const filters = useCargoStore((s) => s.filters);
  const setFilters = useCargoStore((s) => s.setFilters);
  const [items, setItems] = useState<Cargo[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [debouncedSearch, setDebouncedSearch] = useState(filters.search);

  const load = useCallback(
    async (nextPage = 1, reset = false) => {
      try {
        const { data } = await apiClient.get("/cargo/", {
          params: {
            page: nextPage,
            search: debouncedSearch,
            type: filters.cargo_type === "all" ? undefined : filters.cargo_type,
            from_location: undefined,
            price_max: undefined,
          },
        });
        const list = extractList<Cargo>(data);
        if (reset) setItems(list);
        else setItems((prev) => [...prev, ...list]);
        setHasMore(list.length >= 20);
        setPage(nextPage);
      } catch {
        if (reset) setItems([]);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [debouncedSearch, filters.cargo_type]
  );

  useEffect(() => {
    const tId = setTimeout(() => setDebouncedSearch(filters.search), 400);
    return () => clearTimeout(tId);
  }, [filters.search]);

  useEffect(() => {
    setLoading(true);
    load(1, true);
  }, [debouncedSearch, filters.cargo_type, load]);

  if (loading && items.length === 0) {
    return (
      <View className="flex-1 bg-gray-50 p-4">
        <SearchBar
          value={filters.search}
          onChangeText={(search) => setFilters({ search })}
          placeholder={t("common.search")}
        />
        <SkeletonList />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      <View className="p-4 pb-0">
        <SearchBar
          value={filters.search}
          onChangeText={(search) => setFilters({ search })}
          placeholder={t("common.search")}
        />
        <FlatList
          horizontal
          data={types}
          keyExtractor={(x) => x}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <FilterChip
              label={item === "all" ? "All" : item}
              active={filters.cargo_type === item}
              onPress={() => setFilters({ cargo_type: item })}
            />
          )}
        />
      </View>
      <FlatList
        data={items}
        keyExtractor={(c) => c.id}
        contentContainerStyle={{ padding: 16, paddingTop: 0 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              load(1, true);
            }}
          />
        }
        onEndReached={() => {
          if (hasMore && !loading) load(page + 1);
        }}
        onEndReachedThreshold={0.3}
        renderItem={({ item }) => (
          <CargoCard
            cargo={item}
            onPress={() => navigation.navigate("CargoDetail", { id: item.id })}
          />
        )}
      />
    </View>
  );
}
