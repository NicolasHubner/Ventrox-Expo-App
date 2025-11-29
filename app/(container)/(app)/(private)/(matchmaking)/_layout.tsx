import { Stack } from 'expo-router';

const MatchmakingLayout = () => (
  <Stack
    screenOptions={{
      headerShown: false,
      contentStyle: { backgroundColor: 'transparent' },
      animation: 'ios_from_right',
    }}
  >
    <Stack.Screen name='start' />
    <Stack.Screen name='market' />
    <Stack.Screen name='duration' />
    <Stack.Screen name='summary' />
    <Stack.Screen name='lets-wage' />
    <Stack.Screen name='match-in-progress' />
  </Stack>
);

export default MatchmakingLayout;
