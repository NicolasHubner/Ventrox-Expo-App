import { Box, HStack, Text, VStack } from '@components';

import { AVATAR_MAP } from '../constants';
import type { Player } from '../types';

interface PlayerCardProps {
  player: Player;
  assetIcons: { icon: string; color: string }[];
}

export const PlayerCard = ({ player, assetIcons }: PlayerCardProps) => {
  const AvatarComponent = AVATAR_MAP[player.avatar as keyof typeof AVATAR_MAP];

  return (
    <VStack className='items-center gap-2'>
      <Box
        className='h-20 w-20 items-center justify-center overflow-hidden rounded-full'
        style={{ backgroundColor: '#8B5CF6' }}
      >
        {AvatarComponent && <AvatarComponent width={80} height={80} />}
      </Box>
      <Text className='text-base font-semibold text-white'>{player.name}</Text>
      <Text
        className='text-lg font-bold'
        style={{
          color: player.performance < 0 ? '#EF4444' : '#22C55E',
        }}
      >
        {player.performance > 0 ? '↗' : '↘'} {Math.abs(player.performance)}%
      </Text>
      {/* Asset Icons */}
      <HStack className='gap-2'>
        {assetIcons.map((asset, index) => (
          <Box
            key={index}
            className='h-8 w-8 items-center justify-center rounded-full'
            style={{ backgroundColor: asset.color }}
          >
            <Text className='text-xs'>{asset.icon}</Text>
          </Box>
        ))}
      </HStack>
    </VStack>
  );
};
