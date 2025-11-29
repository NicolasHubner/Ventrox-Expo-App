import { Stack } from 'expo-router';

const PublicLayout = () => (
  <Stack screenOptions={{ headerShown: false }}>
    <Stack.Screen name='onboarding' />
    <Stack.Screen name='create-account' />
    <Stack.Screen name='verify' />
    <Stack.Screen name='username' />
    <Stack.Screen name='profile' />
    <Stack.Screen name='invite' />
    <Stack.Screen name='notifications' />
    <Stack.Screen name='success' />
  </Stack>
);

export default PublicLayout;
