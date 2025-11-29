import { useCallback } from 'react';

import { ScrollView } from 'react-native';

import { useRouter } from 'expo-router';
import { ChevronLeft, X } from 'lucide-react-native';

import { Box, ClockIcon, Pressable, Text } from '@components';
import { Avatar1, BronzeTrophy } from '@src/assets';

const ChallengeScreen = () => {
  const router = useRouter();

  // TODO: Fetch challenge data based on challenge id from route params
  // For now using mock data
  const challengeData = {
    username: 'Ashwin',
    expiresIn: '10m',
    message:
      'Send you a invite to play a crypto match\nfor $5.00, with a 2 hour duration',
    rank: 'Bronze player',
    xp: '0xp',
    wager: '5.00 $CPCS',
    opponent: 'Random',
    category: 'Crypto',
    duration: '2 Hours',
    expectedPayout: '10.00 $CPCS',
  };

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const handleDecline = () => {
    // TODO: Implement decline functionality
    console.log('Decline challenge');
    router.back();
  };

  const handleAccept = () => {
    // TODO: Implement accept functionality
    console.log('Accept challenge');
  };

  return (
    <Box className='flex-1 bg-black'>
      <ScrollView className='flex-1'>
        <Box className='px-5 pb-6 pt-14'>
          <Box className='mb-8 flex-row items-center justify-center'>
            <Pressable
              onPress={handleBack}
              className='absolute left-0 h-8 w-8 items-center justify-center rounded-full bg-white/10'
            >
              <ChevronLeft color='white' size={24} />
            </Pressable>
            <Box className='flex-row items-center gap-2 rounded-full bg-white/10 px-4 py-2'>
              <ClockIcon width={20} height={20} />
              <Text className='text-base text-white'>
                Invite expires: {challengeData.expiresIn}
              </Text>
            </Box>
          </Box>
          <Box className='items-center gap-4'>
            <Avatar1 width={100} height={100} />
            <Text className='text-lg font-medium text-white'>
              {challengeData.username}
            </Text>
            <Text className='text-center text-base font-medium text-gray-400'>
              {challengeData.message}
            </Text>
            <Box className='mt-2 flex-row items-center gap-2 rounded-full bg-white/5 px-6 py-3'>
              <Text className='text-base text-white'>{challengeData.rank}</Text>
              <BronzeTrophy width={20} height={20} />
              <Text className='text-base text-white'>{challengeData.xp}</Text>
            </Box>

            <Pressable onPress={handleDecline} className='mt-4'>
              <Box className='flex-row items-center gap-2'>
                <Text className='text-base text-white underline'>
                  Decline match
                </Text>
                <X color='white' size={20} />
              </Box>
            </Pressable>
          </Box>
        </Box>
        <Box className='mx-5 mb-6 rounded-3xl bg-white/5 p-6'>
          <Text className='font-weight-[400] mb-6 text-[20px] uppercase tracking-wider text-gray-400'>
            Match Summary
          </Text>
          <Box className='gap-4'>
            <Box className='flex-row items-center justify-between'>
              <Text className='text-base font-medium text-white'>Wager</Text>
              <Text className='text-base font-medium text-white'>
                {challengeData.wager}
              </Text>
            </Box>
            <Box className='flex-row items-center justify-between'>
              <Text className='text-base font-medium text-white'>Opponent</Text>
              <Text className='text-base font-medium text-white'>
                {challengeData.opponent}
              </Text>
            </Box>
            <Box className='flex-row items-center justify-between'>
              <Text className='text-base font-medium text-white'>Category</Text>
              <Text className='text-base font-medium text-white'>
                {challengeData.category}
              </Text>
            </Box>
            <Box className='flex-row items-center justify-between'>
              <Text className='text-base font-medium text-white'>Duration</Text>
              <Text className='text-base font-medium text-white'>
                {challengeData.duration}
              </Text>
            </Box>
          </Box>
        </Box>
      </ScrollView>
      {/* Expected Payout */}
      <Box className='px-5 pb-4'>
        <Box className='rounded-3xl bg-white/5 px-6 py-4'>
          <Box className='flex-row items-center justify-between'>
            <Text className='text-base font-medium text-white'>
              Expected payout
            </Text>
            <Text className='text-lg font-medium text-white'>
              {challengeData.expectedPayout}
            </Text>
          </Box>
        </Box>
      </Box>
      {/* Accept Button */}
      <Box className='px-5 pb-5'>
        <Pressable
          onPress={handleAccept}
          className='h-14 w-full items-center justify-center rounded-3xl bg-white'
        >
          <Text className='text-base font-semibold text-black'>
            Accept match
          </Text>
        </Pressable>
      </Box>
    </Box>
  );
};

export default ChallengeScreen;
