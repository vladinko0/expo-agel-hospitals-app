// app/_layout.tsx
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {Stack} from 'expo-router';
import '../global.css';

const queryClient = new QueryClient();

const RootLayout = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <Stack
        screenOptions={{
          contentStyle: {backgroundColor: '#f1f5f9'},
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: '#f8fafc',
          },
          headerTitleStyle: {
            fontSize: 18,
            fontWeight: '700',
            color: '#0f172a',
          },
        }}>
        <Stack.Screen name="(tabs)" options={{headerShown: false}} />
        <Stack.Screen
          name="hospital-detail/[id]"
          options={{
            title: 'Detail nemocnice',
            // headerBackTitle: 'Späť', // môžeš nechať alebo zmazať, pri 'minimal' sa aj tak nezobrazí
            headerBackButtonDisplayMode: 'minimal', // namiesto headerBackTitleVisible
          }}
        />
        <Stack.Screen name="modal" options={{presentation: 'modal'}} />
      </Stack>
    </QueryClientProvider>
  );
};

export default RootLayout;
