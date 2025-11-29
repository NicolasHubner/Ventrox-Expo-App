import { Stack } from 'expo-router';

const ContainerLayout = () => (
  <Stack screenOptions={{ headerShown: false }}>
    <Stack.Screen name='(app)' />
  </Stack>
);

export default ContainerLayout;
