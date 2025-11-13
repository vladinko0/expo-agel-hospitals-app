// components/HospitalFilters.tsx
import {zodResolver} from '@hookform/resolvers/zod';
import React from 'react';
import {Controller, useForm, useWatch} from 'react-hook-form';
import {Switch, Text, TextInput, View} from 'react-native';
import {z} from 'zod';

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

export const HospitalFilters: React.FC<HospitalFiltersProps> = ({
  onFiltersChange,
}) => {
  const {control} = useForm<FilterForm>({
    resolver: zodResolver(filterSchema),
    defaultValues: {
      city: '',
      specialization: '',
      treatsChildren: false,
      fulltext: '',
    },
    mode: 'onChange',
    shouldUnregister: false,
  });

  const values = useWatch({control});

  React.useEffect(() => {
    const t = setTimeout(() => {
      const sanitized: FilterForm = {
        city: values.city?.trim() || undefined,
        specialization: values.specialization?.trim() || undefined,
        fulltext: values.fulltext?.trim() || undefined,
        treatsChildren: values.treatsChildren ? true : undefined,
      };
      onFiltersChange(sanitized);
    }, 300);
    return () => clearTimeout(t);
  }, [values, onFiltersChange]);

  const inputBase =
    'mt-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900';

  return (
    <View className="rounded-b-3xl border-b border-slate-200 bg-white px-4 pt-4 pb-3 shadow-sm">
      <Text className="text-xs font-semibold uppercase tracking-wide text-brand-600">
        Filtre
      </Text>
      <Text className="mt-1 text-xs text-slate-500">
        Upresnite hľadanie podľa mesta, špecializácie alebo ďalších parametrov.
      </Text>

      <View className="mt-4">
        <View className="mb-3">
          <Text className="text-xs font-medium text-slate-600">
            Fulltextové vyhľadávanie
          </Text>
          <Controller
            control={control}
            name="fulltext"
            render={({field: {onChange, value}}) => (
              <TextInput
                className={inputBase}
                placeholder="Názov nemocnice, oddelenia…"
                placeholderTextColor="#94a3b8"
                value={value}
                onChangeText={onChange}
                autoCorrect={false}
                autoCapitalize="none"
              />
            )}
          />
        </View>

        <View className="mb-3">
          <Text className="text-xs font-medium text-slate-600">Mesto</Text>
          <Controller
            control={control}
            name="city"
            render={({field: {onChange, value}}) => (
              <TextInput
                className={inputBase}
                placeholder="Napr. Bratislava"
                placeholderTextColor="#94a3b8"
                value={value}
                onChangeText={onChange}
              />
            )}
          />
        </View>

        <View className="mb-3">
          <Text className="text-xs font-medium text-slate-600">
            Špecializácia
          </Text>
          <Controller
            control={control}
            name="specialization"
            render={({field: {onChange, value}}) => (
              <TextInput
                className={inputBase}
                placeholder="Napr. ortopédia, gynekológia…"
                placeholderTextColor="#94a3b8"
                value={value}
                onChangeText={onChange}
              />
            )}
          />
        </View>

        <View className="mt-1 flex-row items-center justify-between rounded-2xl bg-slate-50 px-3 py-2">
          <View>
            <Text className="text-xs font-medium text-slate-700">
              Ošetruje deti
            </Text>
            <Text className="text-[11px] text-slate-500">
              Zobrazí len pracoviská určené aj pre detských pacientov.
            </Text>
          </View>
          <Controller
            control={control}
            name="treatsChildren"
            render={({field: {onChange, value}}) => (
              <Switch value={!!value} onValueChange={onChange} />
            )}
          />
        </View>
      </View>
    </View>
  );
};
