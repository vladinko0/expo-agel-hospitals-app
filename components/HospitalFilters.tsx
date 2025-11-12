// components/HospitalFilters.tsx
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { Switch, Text, TextInput, View } from 'react-native';
import { z } from 'zod';

const filterSchema = z.object({
  city: z.string().optional(),
  specialization: z.string().optional(),
  treatsChildren: z.boolean().optional(),
  fulltext: z.string().optional(),
});
type FilterForm = z.infer<typeof filterSchema>;

interface HospitalFiltersProps {
  onFiltersChange: (filters: FilterForm) => void;
}

export const HospitalFilters: React.FC<HospitalFiltersProps> = ({ onFiltersChange }) => {
  const { control } = useForm<FilterForm>({
    resolver: zodResolver(filterSchema),
    defaultValues: {
      city: '',
      specialization: '',
      treatsChildren: false,
      fulltext: '',
    },
    mode: 'onChange',
    shouldUnregister: false, // zachová hodnoty aj pri re-renderoch
  });

  // sleduj hodnoty formulára, ale nenúť rodiča rerenderovať na každý key-stroke
  const values = useWatch({ control });

  // Debounce 300 ms – výsledky sa budú priebežne aktualizovať, ale bez remountu obrazovky
  React.useEffect(() => {
    const t = setTimeout(() => {
      onFiltersChange(values as FilterForm);
    }, 300);
    return () => clearTimeout(t);
  }, [values, onFiltersChange]);

  return (
    <View className="p-4 bg-white border-b border-gray-200">
      <Text className="text-lg font-semibold mb-3">Filtre</Text>

      <View className="space-y-3">
        <Controller
          control={control}
          name="fulltext"
          render={({ field: { onChange, value } }) => (
            <TextInput
              className="border border-gray-300 rounded-lg px-3 py-2"
              placeholder="Fulltextové vyhľadávanie"
              value={value}
              onChangeText={onChange}
              autoCorrect={false}
              autoCapitalize="none"
            />
          )}
        />

        <Controller
          control={control}
          name="city"
          render={({ field: { onChange, value } }) => (
            <TextInput
              className="border border-gray-300 rounded-lg px-3 py-2"
              placeholder="Mesto"
              value={value}
              onChangeText={onChange}
            />
          )}
        />

        <Controller
          control={control}
          name="specialization"
          render={({ field: { onChange, value } }) => (
            <TextInput
              className="border border-gray-300 rounded-lg px-3 py-2"
              placeholder="Špecializácia"
              value={value}
              onChangeText={onChange}
            />
          )}
        />

        <View className="flex-row items-center justify-between">
          <Text className="text-base">Ošetruje deti</Text>
          <Controller
            control={control}
            name="treatsChildren"
            render={({ field: { onChange, value } }) => (
              <Switch value={!!value} onValueChange={onChange} />
            )}
          />
        </View>
      </View>
    </View>
  );
};
