import { Gem } from 'lucide-react-native';

import { Box, Text, VStack } from '@components';

const LetsWageScreen = () => (
  <VStack className='flex-1 items-center justify-center px-5'>
    {/* Diamond Icon */}
    <Box className='mb-8'>
      <Gem size={120} color='#A78BFA' strokeWidth={1.5} />
    </Box>

    {/* Let's Wage Text */}
    <Text
      className='text-center font-bold uppercase tracking-wider'
      style={{
        fontSize: 48,
        color: '#FFFFFF',
        letterSpacing: 2,
      }}
    >
      Let&apos;s Wage
    </Text>
  </VStack>
);

export default LetsWageScreen;
