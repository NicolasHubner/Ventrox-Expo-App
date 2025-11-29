import { Stack } from 'expo-router';

const PrivateLayout = () => (
  <Stack
    screenOptions={{
      headerShown: false,
      contentStyle: {
        backgroundColor: '#000',
      },
      animation: 'slide_from_right',
    }}
  >
    <Stack.Screen
      name='(tabs)'
      options={{
        headerShown: false,
      }}
    />
    <Stack.Screen
      name='tour-guide'
      options={{
        headerShown: false,
        presentation: 'modal',
      }}
    />
  </Stack>
);

export default PrivateLayout;
