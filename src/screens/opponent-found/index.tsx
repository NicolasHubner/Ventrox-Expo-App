import { useEffect, useState } from 'react';

import { useRouter } from 'expo-router';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { Box, Text, VStack } from '@components';
import { ButtonMatchmaking } from '@src/components/Button/buttom.matchmaking';
import { ScreenMatchMaking } from '@src/components/Screen/ScreenMatchMaking';

const OpponentFoundText = () => {
  const scaleX = useSharedValue(1);
  const scaleY = useSharedValue(1);
  const opacity = useSharedValue(1);

  useEffect(() => {
    scaleX.value = withRepeat(
      withSequence(
        withTiming(1.1, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );

    scaleY.value = withRepeat(
      withSequence(
        withTiming(1.1, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );

    opacity.value = withRepeat(
      withSequence(
        withTiming(0.8, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
  }, [opacity, scaleX, scaleY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scaleX: scaleX.value }, { scaleY: scaleY.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.Text
      style={[
        {
          fontSize: 56,
          fontWeight: 'bold',
          color: 'white',
          letterSpacing: 2,
          textAlign: 'center',
          textShadowColor: 'rgba(139, 92, 246, 0.5)',
          textShadowOffset: { width: 0, height: 0 },
          textShadowRadius: 20,
        },
        animatedStyle,
      ]}
    >
      OPPONENT FOUND
    </Animated.Text>
  );
};

const OpponentFoundScreen = () => {
  const [countdown, setCountdown] = useState(10); // 10 seconds countdown
  const router = useRouter();

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleContinue = () => {
    // Navigate to select assets screen
    router.push('/(container)/(app)/(private)/(matchmaking)/asset-lobby');
  };

  // Mock opponent data
  const opponent = {
    name: 'MALCOM MILLER',
    rank: 20,
    avatar: '🥷',
    tier: 'Silver player',
  };

  return (
    <ScreenMatchMaking
      leftText='Cancel'
      rightText='Match found'
      isBlackBackground
    >
      <VStack className='flex-1 justify-between px-6 py-8'>
        {/* Main Content */}
        <VStack className='flex-1 items-center justify-center gap-16'>
          {/* Large OPPONENT FOUND Text */}
          <OpponentFoundText />

          {/* Opponent Card */}
          <Box
            className='w-full rounded-3xl p-6'
            style={{ backgroundColor: 'rgba(30, 30, 30, 0.9)' }}
          >
            <VStack className='items-center gap-4'>
              {/* Tier Badge */}
              <Box
                className='rounded-full px-4 py-1'
                style={{ backgroundColor: 'rgba(192, 192, 192, 0.3)' }}
              >
                <Text
                  className='text-sm font-medium'
                  style={{ color: '#C0C0C0' }}
                >
                  {opponent.tier}
                </Text>
              </Box>

              {/* Avatar */}
              <Box
                className='h-24 w-24 items-center justify-center rounded-full'
                style={{ backgroundColor: '#8B5CF6' }}
              >
                <Text className='text-5xl'>{opponent.avatar}</Text>
              </Box>

              {/* Name */}
              <Text className='text-3xl font-bold tracking-wider text-white'>
                {opponent.name}
              </Text>

              {/* Rank */}
              <Text className='text-lg text-white opacity-60'>
                Rank {opponent.rank}
              </Text>
            </VStack>
          </Box>

          {/* Countdown Timer */}
          <Box
            className='rounded-2xl px-6 py-3'
            style={{ backgroundColor: 'rgba(139, 92, 246, 0.2)' }}
          >
            <Text className='text-base font-medium text-white'>
              Match starting in: {countdown}s
            </Text>
          </Box>
        </VStack>

        {/* Bottom Button */}
        <ButtonMatchmaking onPress={handleContinue} title='Continue' />
      </VStack>
    </ScreenMatchMaking>
  );
};

export default OpponentFoundScreen;
