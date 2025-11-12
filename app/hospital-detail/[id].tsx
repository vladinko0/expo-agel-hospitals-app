import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ActivityIndicator, FlatList, ScrollView, Text, View } from 'react-native';
import { useAmbulances } from '../../hooks/useAmbulances';
import { useHospital } from '../../hooks/useHospital';

export default function HospitalDetailScreen() {
  const { id } = useLocalSearchParams();
  const { data: hospital, isLoading: hospitalLoading } = useHospital(id as string);
  const {
    data: ambulancesData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: ambulancesLoading,
  } = useAmbulances(id as string);

  const ambulances = ambulancesData?.pages.flatMap(page => page['hydra:member']) || [];

  const loadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const renderAmbulance = ({ item }: { item: any }) => (
    <View className="bg-white p-4 mb-2 rounded-lg border border-gray-100">
      <Text className="text-lg font-semibold">{item.name}</Text>
      {item.nextAvailableSlot && (
        <Text className="text-green-600 text-sm mt-1">
          Voľný termín: {new Date(item.nextAvailableSlot).toLocaleDateString()}
        </Text>
      )}
    </View>
  );

  if (hospitalLoading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-4">
        <Text className="text-2xl font-bold mb-2">{hospital?.name}</Text>
        <Text className="text-gray-600 mb-4">
          {hospital?.address.street}, {hospital?.address.city} {hospital?.address.zip}
        </Text>

        <View className="bg-white p-4 rounded-lg mb-4">
          <Text className="text-lg font-semibold mb-2">Ambulancie</Text>
          {ambulancesLoading && ambulances.length === 0 ? (
            <ActivityIndicator size="small" />
          ) : (
            <FlatList
              data={ambulances}
              renderItem={renderAmbulance}
              keyExtractor={(item) => item.id.toString()}
              scrollEnabled={false}
              onEndReached={loadMore}
              onEndReachedThreshold={0.5}
              ListFooterComponent={
                isFetchingNextPage ? <ActivityIndicator size="small" /> : null
              }
            />
          )}
        </View>
      </View>
    </ScrollView>
  );
}