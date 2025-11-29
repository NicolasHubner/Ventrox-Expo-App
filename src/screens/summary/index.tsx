import { router } from 'expo-router';

import { Button, ButtonText } from '@/components/ui/button';
import CoinIcon from '@assets/icons/coin.svg';
import { Box, HStack, Text, VStack } from '@components';
import { ScreenMatchMaking } from '@src/components/Screen/ScreenMatchMaking';
import { useMatchmakingSummary } from '@src/store';

const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);

export const SummaryScreen = () => {
  const { ventroxAmount, opponentType, category, duration } =
    useMatchmakingSummary();

  // 15% fee of total pot (ventrox × 2)
  const totalPot = ventroxAmount * 2;
  const fee = totalPot * 0.15;
  // 85% of total pot goes to winner
  const expectedPayout = totalPot * 0.85;

  const summaryRows = [
    { label: 'Ventrox', value: `$${ventroxAmount.toFixed(2)}` },
    {
      label: 'Opponent',
      value: opponentType === 'random' ? 'Random' : 'Friend',
    },
    { label: 'Category', value: category ? capitalize(category) : 'All' },
    {
      label: 'Duration',
      value: (() => {
        const hours = parseInt(duration);
        return `${hours} Hour${hours === 1 ? '' : 's'}`;
      })(),
    },
    { label: 'Fee', value: `$${fee.toFixed(2)}` },
  ];

  return (
    <ScreenMatchMaking>
      {/* Match Summary */}
      <Box className='mb-8 rounded-2xl p-5'>
        <Text className='mb-4 text-sm font-bold uppercase tracking-wider text-white opacity-70'>
          Match Summary
        </Text>
        <VStack className='gap-3'>
          {summaryRows.map((row, index) => (
            <HStack key={index} className='items-center justify-between'>
              <Text className='text-base text-white'>{row.label}</Text>
              <Text className='text-base font-semibold text-white'>
                {row.value}
              </Text>
            </HStack>
          ))}
        </VStack>
      </Box>
      {/* Expected Payout */}
      <Box className='mb-8 rounded-2xl bg-black/20 p-5'>
        <HStack className='items-center justify-between'>
          <Text className='text-base text-white'>Expected payout</Text>
          <HStack className='items-center gap-2'>
            <CoinIcon width={24} height={24} />
            <Text className='text-lg font-bold text-white'>
              ${expectedPayout.toFixed(2)}
            </Text>
          </HStack>
        </HStack>
      </Box>

      {/* Start Wage Button */}
      <Button
        size='xl'
        className='mb-8 h-14 rounded-full bg-white'
        onPress={() =>
          router.push(
            '/(container)/(app)/(private)/(matchmaking)/finding-match'
          )
        }
      >
        <ButtonText className='text-base font-semibold text-black'>
          Start wage
        </ButtonText>
      </Button>

      {/* Policies */}
      <VStack className='gap-6 pb-8'>
        <VStack className='gap-2'>
          <Text className='text-sm font-bold text-white'>Forfeit</Text>
          <Text className='text-sm leading-5 text-white opacity-70'>
            By starting the match making you can&apos;t cancel without paying a
            forfeit fee. This to make sure everything in the game is running
            fairly towards opponents.
          </Text>
        </VStack>
        <VStack className='gap-2'>
          <Text className='text-sm font-bold text-white'>
            Cancellation policy
          </Text>
          <Text className='text-sm leading-5 text-white opacity-70'>
            By starting the match making you can&apos;t cancel without paying a
            forfeit fee. This to make sure everything in the game is running
            fairly towards opponents.
          </Text>
        </VStack>
      </VStack>
    </ScreenMatchMaking>
  );
};
