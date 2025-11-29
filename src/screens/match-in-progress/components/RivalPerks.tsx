import { Flame } from 'lucide-react-native';

import { Box, HStack, Text, VStack } from '@components';

import type { Perk, Player } from '../types';

interface RivalPerksProps {
  rivalPlayer: Player;
  perks: Perk[];
}

export const RivalPerks = ({ rivalPlayer, perks }: RivalPerksProps) => (
  <Box
    className='mb-4 rounded-2xl p-4'
    style={{ backgroundColor: 'rgba(30, 30, 30, 0.8)' }}
  >
    <HStack className='mb-4 items-center justify-between'>
      <Text className='text-base font-medium text-white'>Rival perks</Text>
      <HStack className='items-center gap-1'>
        <Flame size={14} color='#FF6B00' fill='#FF6B00' />
        <Text className='text-sm font-semibold text-white'>
          {rivalPlayer.perksActive}/{rivalPlayer.perksTotal}
        </Text>
      </HStack>
    </HStack>

    <HStack className='justify-between'>
      {perks.map(perk => (
        <Box
          key={perk.id}
          className='h-28 w-28 items-center justify-center rounded-2xl'
          style={{
            backgroundColor: perk.unlocked
              ? 'rgba(139, 92, 246, 0.2)'
              : 'rgba(60, 60, 60, 0.5)',
          }}
        >
          {perk.unlocked ? (
            <VStack className='items-center gap-2'>
              <Text className='text-3xl'>{perk.icon}</Text>
              <Text className='text-sm text-white'>{perk.name}</Text>
            </VStack>
          ) : (
            <Text className='text-4xl opacity-30'>{perk.icon}</Text>
          )}
        </Box>
      ))}
    </HStack>
  </Box>
);
