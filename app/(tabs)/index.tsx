import { Link } from 'expo-router';
import React from 'react';
import { ActivityIndicator, FlatList, Image, RefreshControl, Text, TouchableOpacity, View } from 'react-native';
import { HospitalFilters } from '../../components/HospitalFilters';
import { useHospitals } from '../../hooks/useHospitals';
import { Hospital } from '../../types/api';

type FilterForm = {
  city?: string;
  specialization?: string;
  treatsChildren?: boolean;
  fulltext?: string;
};

export default function HospitalsScreen() {
  const [filters, setFilters] = React.useState<FilterForm>({});

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetching,     // refetch/next page prebieha
    isLoading,      // len úplne prvé načítanie
    isError,
    error,
    refetch,
  } = useHospitals(filters);

  const hospitals: Hospital[] = data?.pages.flatMap((p: any) => p['hydra:member']) ?? [];

  const loadMore = () => {
    if (hasNextPage && !isFetchingNextPage) fetchNextPage();
  };

  const renderHospital = ({ item }: { item: Hospital }) => (
    <Link href={`/hospital-detail/${item.id}`} asChild>
      <TouchableOpacity className="bg-white p-4 mb-2 rounded-lg shadow-sm border border-gray-100">
        <View className="flex-row items-center">
          {item.thumbnail && (
            <Image
              source={{ uri: `https://moj.agel.sk${item.thumbnail.url}` }}
              className="w-16 h-16 rounded-lg mr-4"
            />
          )}
          <View className="flex-1">
            <Text className="text-lg font-semibold">{item.name}</Text>
            <Text className="text-gray-600">
              {item.address.street}, {item.address.city}
            </Text>
            {item.nextAvailableSlot && (
              <Text className="text-green-600 text-sm mt-1">
                Najbližší voľný termín: {new Date(item.nextAvailableSlot).toLocaleDateString()}
              </Text>
            )}
          </View>
        </View>
      </TouchableOpacity>
    </Link>
  );

  const renderFooter = () =>
    isFetchingNextPage ? (
      <View className="py-4"><ActivityIndicator size="small" /></View>
    ) : null;

  // 👇 vlastný stav pre "pull-to-refresh" – RefreshControl sa nezobrazí pri písaní filtrov
  const [refreshing, setRefreshing] = React.useState(false);
  const onRefresh = React.useCallback(async () => {
    try {
      setRefreshing(true);
      await refetch({ cancelRefetch: false });
    } finally {
      setRefreshing(false);
    }
  }, [refetch]);

  return (
    <View className="flex-1 bg-gray-50">
      <HospitalFilters onFiltersChange={setFilters} />

      {isError ? (
        <View className="flex-1 justify-center items-center p-4">
          <Text className="text-red-500">Chyba: {(error as Error).message}</Text>
        </View>
      ) : isLoading && hospitals.length === 0 ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <>
          {/* 👇 Inline loader len pri auto-refetchi (nie pri pull-to-refresh, nie pri načítaní ďalšej strany) */}
          {isFetching && !refreshing && !isFetchingNextPage && hospitals.length > 0 ? (
            <View className="py-2 items-center"><ActivityIndicator /></View>
          ) : null}

          <FlatList
            data={hospitals}
            renderItem={renderHospital}
            keyExtractor={(item) => String(item.id)}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            ListFooterComponent={renderFooter}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            className="p-4"
            keyboardShouldPersistTaps="handled"
          />
        </>
      )}
    </View>
  );
}
