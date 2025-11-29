import { memo } from 'react';

import { Avatar2, NegativeArrow, PositiveArrow } from '@assets';
import { Box, Text } from '@components';

interface PlayerSectionProps {
  username: string;
  percentage: number;
}

export const PlayerSection = memo(
  ({ username, percentage }: PlayerSectionProps) => (
    <Box className='items-center justify-center'>
      <Box className='mb-1 h-10 w-10 overflow-hidden rounded-full'>
        <Avatar2 width={40} height={40} />
      </Box>
      <Text className='mb-0.5 text-sm font-medium text-white'>{username}</Text>
      <Box className='flex-row items-center'>
        {percentage >= 0 ? (
          <PositiveArrow width={10} height={10} color='#65BF73' />
        ) : (
          <NegativeArrow width={10} height={10} color='#E45416' />
        )}
        <Text
          className='ml-0.5 text-xs'
          style={{
            color: percentage >= 0 ? '#65BF73' : '#E45416',
          }}
        >
          {Math.abs(percentage).toFixed(2)}%
        </Text>
      </Box>
    </Box>
  )
);

PlayerSection.displayName = 'PlayerSection';
