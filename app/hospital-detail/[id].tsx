// app/hospital-detail/[id].tsx
import { MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { useAmbulances } from '../../hooks/useAmbulances';
import { useHospital } from '../../hooks/useHospital';

const HospitalDetailScreen = () => {
  const { id } = useLocalSearchParams();
  const { data: hospital, isLoading: hospitalLoading } = useHospital(
    id as string,
  );
  const {
    data: ambulancesData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: ambulancesLoading,
  } = useAmbulances(id as string);

  const ambulances =
    ambulancesData?.pages.flatMap((page) => page['hydra:member']) || [];

  const loadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const renderAmbulance = ({ item }: { item: any }) => {
    const nextSlot = item.nextAvailableSlot
      ? new Date(item.nextAvailableSlot).toLocaleDateString()
      : null;

    return (
      <View className="mb-2 rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
        <View className="flex-row items-center">
          <View className="mr-3 h-9 w-9 items-center justify-center rounded-2xl bg-brand-50">
            <MaterialIcons name="medical-services" size={20} color="#2563eb" />
          </View>
          <View className="flex-1">
            <Text className="text-base font-semibold text-slate-900">
              {item.name}
            </Text>
            {nextSlot && (
              <View className="mt-2 self-start rounded-full bg-emerald-50 px-2 py-1">
                <Text className="text-[11px] font-medium text-emerald-700">
                  Voľný termín {nextSlot}
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
    );
  };

  if (hospitalLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-slate-50">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-slate-50">
      <View className="p-4">
        <View className="mb-4 rounded-3xl bg-white p-4 shadow-sm">
          <Text className="text-xs font-semibold uppercase tracking-wide text-brand-600">
            Nemocnica
          </Text>
          <Text className="mt-1 text-2xl font-bold text-slate-900">
            {hospital?.name}
          </Text>

          <View className="mt-3 flex-row items-start">
            <View className="mt-0.5">
              <MaterialIcons name="location-on" size={18} color="#64748b" />
            </View>
            <View className="ml-1.5 flex-1">
              <Text className="text-sm text-slate-600">
                {hospital?.address.street},{' '}
                {hospital?.address.city} {hospital?.address.zip}
              </Text>
            </View>
          </View>
        </View>

        <View className="mb-6 rounded-3xl bg-white p-4 shadow-sm">
          <View className="mb-3 flex-row items-center justify-between">
            <View>
              <Text className="text-lg font-semibold text-slate-900">
                Ambulancie
              </Text>
              <Text className="mt-1 text-xs text-slate-500">
                Zoznam ambulancií v rámci tejto nemocnice
              </Text>
            </View>
            {ambulancesLoading && ambulances.length === 0 ? (
              <ActivityIndicator size="small" />
            ) : null}
          </View>

          {ambulances.length === 0 && !ambulancesLoading ? (
            <Text className="py-2 text-sm text-slate-500">
              Žiadne ambulancie na zobrazenie.
            </Text>
          ) : (
            <FlatList
              data={ambulances}
              renderItem={renderAmbulance}
              keyExtractor={(item) => item.id.toString()}
              scrollEnabled={false}
              onEndReached={loadMore}
              onEndReachedThreshold={0.5}
              ItemSeparatorComponent={() => <View className="h-1" />}
              ListFooterComponent={
                isFetchingNextPage ? (
                  <View className="py-2">
                    <ActivityIndicator size="small" />
                  </View>
                ) : null
              }
            />
          )}
        </View>
      </View>
    </ScrollView>
  );
};

export default HospitalDetailScreen;
