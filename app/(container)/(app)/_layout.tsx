import { Stack } from 'expo-router';

const AppLayout = () => (
  <Stack screenOptions={{ headerShown: false }}>
    <Stack.Screen name='(public)' />
    <Stack.Screen name='(private)' />
  </Stack>
);

export default AppLayout;
