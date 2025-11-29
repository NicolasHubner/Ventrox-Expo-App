import { LinearGradient } from 'expo-linear-gradient';

import { Text, VStack } from '@components';

export const SelectedLabel = () => (
  <VStack className='absolute z-10 rounded-lg' style={{ bottom: -12 }}>
    <LinearGradient
      colors={['rgb(139, 92, 246)', 'rgb(59, 130, 246)']}
      start={{ x: 0, y: 0.5 }}
      end={{ x: 1, y: 0.5 }}
      style={{
        paddingHorizontal: 24,
        paddingVertical: 8,
        borderRadius: 24,
      }}
    >
      <Text className='text-lg font-semibold text-white'>Selected</Text>
    </LinearGradient>
  </VStack>
);
