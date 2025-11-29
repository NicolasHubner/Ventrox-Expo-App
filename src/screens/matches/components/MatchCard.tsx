import { Box, Pressable } from '@components';

import { Match } from '../types';
import { MatchStatusPill } from './MatchStatusPill';
import { PlayerSection } from './PlayerSection';

interface MatchCardProps {
  match: Match;
}

export const MatchCard = ({ match }: MatchCardProps) => (
  <Pressable className='mb-4 h-[86px] w-[350px] overflow-hidden rounded-[14px] bg-[#1a1a1a] px-4 py-2'>
    <Box className='h-full flex-row items-center justify-between'>
      <PlayerSection
        username={match.player1.username}
        percentage={match.player1.percentage}
      />
      <MatchStatusPill match={match} />
      <PlayerSection
        username={match.player2.username}
        percentage={match.player2.percentage}
      />
    </Box>
  </Pressable>
);
