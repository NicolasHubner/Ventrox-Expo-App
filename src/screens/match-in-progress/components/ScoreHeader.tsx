import { Box, HStack, Text } from '@components';

import type { Player } from '../types';

interface ScoreHeaderProps {
  currentPlayer: Player;
  rivalPlayer: Player;
}

export const ScoreHeader = ({
  currentPlayer,
  rivalPlayer,
}: ScoreHeaderProps) => (
  <HStack className='items-center justify-between border-b border-white/10 px-6 py-4'>
    {/* You */}
    <HStack className='items-center gap-2'>
      <Text className='text-[16px] font-medium text-white opacity-50'>You</Text>
      <Box className='h-[26px] flex-row items-center justify-center gap-1 rounded-lg border border-white/20 bg-white/10 px-2'>
        <Text
          className='text-[12px]'
          style={{ lineHeight: 16, includeFontPadding: false }}
        >
          🔥
        </Text>
        <Text
          className='text-[12px] font-semibold text-white'
          style={{ lineHeight: 16, includeFontPadding: false }}
        >
          {currentPlayer.perksActive}/{currentPlayer.perksTotal}
        </Text>
      </Box>
    </HStack>

    {/* PERKS */}
    <Text className='text-xl font-bold tracking-wider text-white'>PERKS</Text>

    {/* Rival */}
    <HStack className='items-center gap-2'>
      <Box className='h-[26px] flex-row items-center justify-center gap-1 rounded-lg border border-white/20 bg-white/10 px-2'>
        <Text
          className='text-[12px]'
          style={{ lineHeight: 16, includeFontPadding: false }}
        >
          🔥
        </Text>
        <Text
          className='text-[12px] font-semibold text-white'
          style={{ lineHeight: 16, includeFontPadding: false }}
        >
          {rivalPlayer.perksActive}/{rivalPlayer.perksTotal}
        </Text>
      </Box>
      <Text className='text-[16px] font-medium text-white opacity-50'>
        Rival
      </Text>
    </HStack>
  </HStack>
);
