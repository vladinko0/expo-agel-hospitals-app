// app/(tabs)/explore.tsx
import { MaterialIcons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

const Explore = () => {
  return (
    <View className="flex-1 bg-slate-50">
      <View className="px-4 pt-6">
        <Text className="text-xs font-semibold uppercase tracking-wide text-brand-600">
          Prehľad
        </Text>
        <Text className="mt-1 text-2xl font-bold text-slate-900">
          Mapa nemocníc
        </Text>
        <Text className="mt-2 text-sm text-slate-500">
          Interaktívna mapa bude čoskoro dostupná. Zatiaľ môžete využiť zoznam
          nemocníc v prvej záložke.
        </Text>
      </View>

      <View className="flex-1 items-center justify-center px-4 pb-10">
        <View className="w-full max-w-xl items-center rounded-3xl border border-dashed border-slate-300 bg-white/90 p-6 shadow-sm">
          <View className="h-14 w-14 items-center justify-center rounded-2xl bg-brand-50">
            <MaterialIcons name="map" size={32} color="#2563eb" />
          </View>

          <Text className="mt-4 text-base font-semibold text-slate-900">
            Mapa čoskoro
          </Text>
          <Text className="mt-2 text-center text-sm leading-relaxed text-slate-500">
            Pracujeme na zobrazení všetkých nemocníc AGEL na interaktívnej
            mape. Zatiaľ si prosím vyberte nemocnicu zo zoznamu.
          </Text>
        </View>
      </View>
    </View>
  );
};

export default Explore;
