import { Box, Text } from '@components';

import { Match } from '../types';

interface MatchStatusPillProps {
  match: Match;
}

export const MatchStatusPill = ({ match }: MatchStatusPillProps) => {
  const getStatusColor = () => {
    if (match.status === 'winning') return '#22c55e';
    if (match.status === 'losing') return '#ef4444';
    return '#f97316';
  };

  const getStatusText = () => {
    if (match.status === 'winning') return 'Winning';
    if (match.status === 'losing') return 'Losing';
    return match.timeRemaining;
  };

  return (
    <Box className='items-center justify-center px-2'>
      <Box className='mb-1 items-center justify-center'>
        <Box
          className='flex-row items-center rounded-2xl px-2 py-1.5'
          style={{
            backgroundColor: 'rgba(51, 51, 50, 0.80)',
            gap: 11,
          }}
        >
          <Box
            className='h-2 w-2 rounded-full'
            style={{ backgroundColor: getStatusColor() }}
          />
          <Text className='text-xs font-semibold text-white'>
            {getStatusText()}
          </Text>
        </Box>
      </Box>
      <Text className='text-xs text-gray-400'>Wager ${match.wagerAmount}</Text>
    </Box>
  );
};
