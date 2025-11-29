import { Box, HStack, Text, VStack } from '@components';

import type { Player } from '../types';
import { PlayerCard } from './PlayerCard';

interface VSSectionProps {
  currentPlayer: Player;
  rivalPlayer: Player;
  wagerAmount: string;
  isWinning: boolean;
}

export const VSSection = ({
  currentPlayer,
  rivalPlayer,
  wagerAmount,
  isWinning,
}: VSSectionProps) => {
  const currentPlayerAssets = [
    { icon: '☕', color: '#047857' },
    { icon: '₿', color: '#F59E0B' },
    { icon: '🍎', color: '#1E293B' },
  ];

  const rivalPlayerAssets = [
    { icon: '💧', color: '#3B82F6' },
    { icon: '🍎', color: '#1E293B' },
    { icon: '🎬', color: '#DC2626' },
  ];

  return (
    <VStack className='items-center border-b border-white/10 px-6 py-6'>
      <HStack className='w-full items-start justify-between'>
        {/* Current Player */}
        <PlayerCard player={currentPlayer} assetIcons={currentPlayerAssets} />

        {/* VS */}
        <VStack className='items-center gap-6'>
          <Box
            className='flex-row items-center gap-1 rounded-2xl border px-2 py-1.5'
            style={{
              borderColor: isWinning ? '#44EAA3' : '#EF4444',
              backgroundColor: isWinning
                ? 'rgba(68, 234, 163, 0.20)'
                : 'rgba(239, 68, 68, 0.20)',
            }}
          >
            <Text
              className='text-sm font-medium'
              style={{ color: isWinning ? '#44EAA3' : '#EF4444' }}
            >
              {isWinning ? 'Winning' : 'Losing'}
            </Text>
          </Box>
          <Box>
            <Text className='text-5xl font-bold text-white'>VS</Text>
            <Text className='text-sm font-medium text-white opacity-50'>
              Wager {wagerAmount}
            </Text>
          </Box>
        </VStack>

        {/* Rival Player */}
        <PlayerCard player={rivalPlayer} assetIcons={rivalPlayerAssets} />
      </HStack>
    </VStack>
  );
};
