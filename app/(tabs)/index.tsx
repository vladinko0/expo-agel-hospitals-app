// app/(tabs)/index.tsx
import {MaterialIcons} from '@expo/vector-icons';
import {Link} from 'expo-router';
import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  RefreshControl,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {HospitalFilters} from '../../components/HospitalFilters';
import {useHospitals} from '../../hooks/useHospitals';
import {useSpecializationHospitalIds} from '../../hooks/useSpecializationHospitalIds';
import {Hospital} from '../../types/api';

type FilterForm = {
  city?: string;
  specialization?: string;
  treatsChildren?: boolean;
  fulltext?: string;
};

const HospitalsScreen = () => {
  const [filters, setFilters] = React.useState<FilterForm>({});

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetching,
    isLoading,
    isError,
    error,
    refetch,
  } = useHospitals(filters);

  const hospitals: Hospital[] =
    data?.pages.flatMap((p: any) => p['hydra:member']) ?? [];

  // špecializácia – zisti, ktoré nemocnice majú ambulanciu s daným názvom
  const {data: specializationHospitalIds, isLoading: specializationLoading} =
    useSpecializationHospitalIds(filters.specialization);

  const normalizedCity = filters.city?.trim().toLowerCase();
  const normalizedFulltext = filters.fulltext?.trim().toLowerCase();

  let displayedHospitals = hospitals;

  // mesto – client-side dofiltrovanie
  if (normalizedCity && normalizedCity.length > 0) {
    displayedHospitals = displayedHospitals.filter(h =>
      h.address.city?.toLowerCase().includes(normalizedCity),
    );
  }

  // fulltext – nad názvom / adresou
  if (normalizedFulltext && normalizedFulltext.length > 0) {
    displayedHospitals = displayedHospitals.filter(h => {
      const name = h.name?.toLowerCase() ?? '';
      const city = h.address.city?.toLowerCase() ?? '';
      const street = h.address.street?.toLowerCase() ?? '';
      return (
        name.includes(normalizedFulltext) ||
        city.includes(normalizedFulltext) ||
        street.includes(normalizedFulltext)
      );
    });
  }

  // špecializácia – ak je zadaná a máme idčka nemocníc z ambulancií,
  // necháme len tie nemocnice, ktoré patria medzi ne
  if (
    filters.specialization &&
    filters.specialization.trim().length > 0 &&
    specializationHospitalIds
  ) {
    const idSet = new Set(specializationHospitalIds);
    displayedHospitals = displayedHospitals.filter(h => idSet.has(h.id));
  }

  const loadMore = () => {
    if (hasNextPage && !isFetchingNextPage) fetchNextPage();
  };

  const renderHospital = ({item}: {item: Hospital}) => {
    const nextSlot = item.nextAvailableSlot
      ? new Date(item.nextAvailableSlot).toLocaleDateString()
      : null;

    return (
      <Link href={`/hospital-detail/${item.id}`} asChild>
        <TouchableOpacity className="mb-3 rounded-2xl bg-white p-4 shadow-sm border border-slate-100">
          <View className="flex-row items-center">
            {item.thumbnail ? (
              <View className="mr-4 overflow-hidden rounded-2xl bg-slate-100">
                <Image
                  source={{uri: `https://moj.agel.sk${item.thumbnail.url}`}}
                  className="h-16 w-16"
                  resizeMode="cover"
                />
              </View>
            ) : (
              <View className="mr-4 h-16 w-16 items-center justify-center rounded-2xl bg-slate-100">
                <MaterialIcons
                  name="local-hospital"
                  size={26}
                  color="#94a3b8"
                />
              </View>
            )}

            <View className="flex-1">
              <Text
                className="text-base font-semibold text-slate-900"
                numberOfLines={2}>
                {item.name}
              </Text>

              <View className="mt-1 flex-row items-center">
                <MaterialIcons name="location-on" size={14} color="#64748b" />
                <Text className="ml-1 text-xs text-slate-500" numberOfLines={1}>
                  {item.address.street}, {item.address.city}
                </Text>
              </View>

              <View className="mt-2 flex-row items-center justify-between">
                <View className="rounded-full bg-brand-50 px-2 py-1">
                  <Text className="text-[11px] font-medium text-brand-700">
                    {item.address.city}
                  </Text>
                </View>

                {nextSlot && (
                  <View className="flex-wrap ml-4 max-w-[65%] rounded-2xl bg-emerald-50 px-2 py-1">
                    <View className="flex-row items-center">
                      <MaterialIcons
                        name="event-available"
                        size={14}
                        color="#16a34a"
                      />
                      <Text className="ml-1 text-[11px] font-medium text-emerald-700 ">
                        Voľné termíny od
                      </Text>
                    </View>
                    <Text className="text-[11px] font-semibold text-emerald-700">
                      {nextSlot}
                    </Text>
                  </View>
                )}
              </View>
            </View>

            <MaterialIcons name="chevron-right" size={20} color="#cbd5f5" />
          </View>
        </TouchableOpacity>
      </Link>
    );
  };

  const renderFooter = () =>
    isFetchingNextPage ? (
      <View className="py-4">
        <ActivityIndicator size="small" />
      </View>
    ) : null;

  const [refreshing, setRefreshing] = React.useState(false);
  const onRefresh = React.useCallback(async () => {
    try {
      setRefreshing(true);
      await refetch({cancelRefetch: false});
    } finally {
      setRefreshing(false);
    }
  }, [refetch]);

  const isInitialLoading =
    (isLoading || specializationLoading) && displayedHospitals.length === 0;

  return (
    <View className="flex-1 bg-slate-50">
      <HospitalFilters onFiltersChange={setFilters} />

      {isError ? (
        <View className="flex-1 items-center justify-center p-4">
          <Text className="text-center text-sm text-red-500">
            Chyba pri načítavaní nemocníc:
          </Text>
          <Text className="mt-1 text-center text-xs text-red-400">
            {(error as Error).message}
          </Text>
        </View>
      ) : isInitialLoading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <>
          {(isFetching || specializationLoading) &&
          !refreshing &&
          !isFetchingNextPage &&
          displayedHospitals.length > 0 ? (
            <View className="items-center py-2">
              <ActivityIndicator />
            </View>
          ) : null}

          <FlatList
            data={displayedHospitals}
            renderItem={renderHospital}
            keyExtractor={item => String(item.id)}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            ListFooterComponent={renderFooter}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            className="px-4 pt-3 pb-2"
            contentContainerStyle={{paddingBottom: 16}}
            keyboardShouldPersistTaps="handled"
          />
        </>
      )}
    </View>
  );
};

export default HospitalsScreen;
