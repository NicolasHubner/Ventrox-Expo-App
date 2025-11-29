import { useCallback, useEffect, useMemo, useState } from 'react';

import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import ClockMatchingIcon from '@assets/images/clock-matching.svg';
import TrophyIcon from '@assets/images/trophy.svg';
import { Box, HStack, Text, VStack } from '@components';
import { ScreenMatchMaking } from '@src/components/Screen/ScreenMatchMaking';

interface TaskItem {
  id: number;
  text: string;
  completed: boolean;
  icon: typeof Check;
}

const ITEM_HEIGHT = 80;
const CONTAINER_HEIGHT = 300;

const MATCHMAKING_TASKS: TaskItem[] = [
  { id: 1, text: 'Finding opponent', completed: true, icon: Check },
  { id: 2, text: 'Checking game type', completed: true, icon: Check },
  { id: 3, text: 'Updating balance', completed: false, icon: Check },
  { id: 4, text: 'Finding opponent', completed: true, icon: Check },
  { id: 5, text: 'Checking game type', completed: true, icon: Check },
  { id: 6, text: 'Updating balance', completed: false, icon: Check },
];

// Simulated matchmaking promise
const simulateMatchmaking = (): Promise<{
  matchId: string;
  opponent: string;
}> =>
  new Promise(resolve => {
    // Simulate finding a match after 5 seconds
    setTimeout(() => {
      resolve({
        matchId: `match-${Date.now()}`,
        opponent: 'CyberNinja',
      });
    }, 15000); // 5 seconds delay
  });

interface ScrollingTaskItemProps {
  task: TaskItem;
  index: number;
  translateY: ReturnType<typeof useSharedValue<number>>;
}

const ScrollingTaskItem = ({
  task,
  index,
  translateY,
}: ScrollingTaskItemProps) => {
  const animatedStyle = useAnimatedStyle(() => {
    const basePosition = index * ITEM_HEIGHT;
    const totalHeight = ITEM_HEIGHT * MATCHMAKING_TASKS.length;

    // Calculate position with proper modulo to avoid flicker
    let currentPosition = (basePosition + translateY.value) % totalHeight;

    // Ensure smooth wrapping
    if (currentPosition < -ITEM_HEIGHT) {
      currentPosition = currentPosition + totalHeight;
    } else if (currentPosition > CONTAINER_HEIGHT + ITEM_HEIGHT) {
      currentPosition = currentPosition - totalHeight;
    }

    // Calculate distance from center
    const center = CONTAINER_HEIGHT / 2;
    const itemCenter = currentPosition + ITEM_HEIGHT / 2;
    const distanceFromCenter = Math.abs(itemCenter - center);
    const maxDistance = CONTAINER_HEIGHT / 2;

    // Scale based on distance from center (bigger in center)
    const scale = 1 + (1 - Math.min(distanceFromCenter / maxDistance, 1)) * 0.8;

    // Opacity based on distance from center
    const opacity = 1 - Math.min(distanceFromCenter / maxDistance, 1) * 0.7;

    return {
      transform: [{ translateY: currentPosition }, { scale }],
      opacity,
      position: 'absolute' as const,
      width: '100%',
    };
  });

  const iconAnimatedStyle = useAnimatedStyle(() => {
    const basePosition = index * ITEM_HEIGHT;
    const totalHeight = ITEM_HEIGHT * MATCHMAKING_TASKS.length;

    // Calculate position with proper modulo
    let currentPosition = (basePosition + translateY.value) % totalHeight;

    // Ensure smooth wrapping
    if (currentPosition < -ITEM_HEIGHT) {
      currentPosition = currentPosition + totalHeight;
    } else if (currentPosition > CONTAINER_HEIGHT + ITEM_HEIGHT) {
      currentPosition = currentPosition - totalHeight;
    }

    // Calculate progress from bottom to center (0 = bottom, 1 = center)
    const center = CONTAINER_HEIGHT / 2;
    const itemCenter = currentPosition + ITEM_HEIGHT / 2;

    // Progress: 0 at bottom, 1 at center, 0 at top
    const progress =
      itemCenter < center
        ? itemCenter / center // Coming from bottom (0 to 1)
        : 1 - (itemCenter - center) / center; // Going to top (1 to 0)

    const clampedProgress = Math.max(0, Math.min(1, progress));

    // Background only fills when close to center (>0.6 progress)
    const fillThreshold = 0.6;
    const backgroundColor =
      clampedProgress > fillThreshold
        ? `rgba(139, 92, 246, ${
            (clampedProgress - fillThreshold) / (1 - fillThreshold)
          })`
        : 'transparent';

    // Border color transitions from blue to purple
    const borderR = Math.round(59 + (139 - 59) * clampedProgress);
    const borderG = Math.round(130 + (92 - 130) * clampedProgress);
    const borderB = Math.round(246 + (246 - 246) * clampedProgress);
    const borderColor = `rgba(${borderR}, ${borderG}, ${borderB}, 0.8)`;

    return {
      backgroundColor,
      borderColor,
    };
  });

  const checkAnimatedStyle = useAnimatedStyle(() => {
    const basePosition = index * ITEM_HEIGHT;
    const totalHeight = ITEM_HEIGHT * MATCHMAKING_TASKS.length;

    // Calculate position with proper modulo
    let currentPosition = (basePosition + translateY.value) % totalHeight;

    // Ensure smooth wrapping
    if (currentPosition < -ITEM_HEIGHT) {
      currentPosition = currentPosition + totalHeight;
    } else if (currentPosition > CONTAINER_HEIGHT + ITEM_HEIGHT) {
      currentPosition = currentPosition - totalHeight;
    }

    const center = CONTAINER_HEIGHT / 2;
    const itemCenter = currentPosition + ITEM_HEIGHT / 2;
    const distanceFromCenter = Math.abs(itemCenter - center);
    const maxDistance = CONTAINER_HEIGHT / 2;

    const checkProgress =
      1 - Math.min(distanceFromCenter / (maxDistance * 0.5), 1);
    const checkScale = checkProgress;
    const checkOpacity = checkProgress;

    return {
      transform: [{ scale: checkScale }],
      opacity: checkOpacity,
    };
  });

  return (
    <Animated.View
      style={[{ height: ITEM_HEIGHT, justifyContent: 'center' }, animatedStyle]}
    >
      <HStack className='items-center justify-center gap-4 px-4'>
        <Animated.View
          style={[
            {
              width: 28,
              height: 28,
              borderRadius: 14,
              justifyContent: 'center',
              alignItems: 'center',
              borderWidth: 2,
            },
            iconAnimatedStyle,
          ]}
        >
          <Animated.View style={checkAnimatedStyle}>
            <Check size={16} color='white' strokeWidth={3} />
          </Animated.View>
        </Animated.View>
        <Text className='text-xl font-medium text-white'>{task.text}</Text>
      </HStack>
    </Animated.View>
  );
};

const ScrollingTaskList = ({
  matchFound,
  onWageComplete,
}: {
  matchFound: boolean;
  onWageComplete: () => void;
}) => {
  const translateY = useSharedValue(0);

  const duplicatedTasks = useMemo(
    () => [
      ...MATCHMAKING_TASKS,
      ...MATCHMAKING_TASKS,
      ...MATCHMAKING_TASKS,
      ...MATCHMAKING_TASKS,
      ...MATCHMAKING_TASKS,
      ...MATCHMAKING_TASKS,
    ],
    []
  );

  useEffect(() => {
    if (!matchFound) {
      // Continuous scrolling animation while searching
      translateY.value = withRepeat(
        withTiming(-ITEM_HEIGHT * MATCHMAKING_TASKS.length, {
          duration: 8000,
          easing: Easing.linear,
        }),
        -1,
        false
      );
    }
    // Animation stops when matchFound becomes true
  }, [translateY, matchFound]);

  useEffect(() => {
    // Navigate after match is found with a delay
    if (matchFound) {
      const timer = setTimeout(() => {
        onWageComplete();
      }, 2000); // Wait 2 seconds after match found

      return () => clearTimeout(timer);
    }
  }, [matchFound, onWageComplete]);

  return (
    <Box
      style={{
        height: CONTAINER_HEIGHT,
        overflow: 'hidden',
        width: '100%',
        position: 'relative',
      }}
    >
      <Animated.View>
        {duplicatedTasks.map((task, index) => (
          <ScrollingTaskItem
            key={`${task.id}-${index}`}
            task={task}
            index={index}
            translateY={translateY}
          />
        ))}
      </Animated.View>

      {/* Top gradient overlay */}
      <LinearGradient
        colors={['#6401FE', 'rgba(100, 1, 254, 0)']}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 80,
          pointerEvents: 'none',
        }}
      />

      {/* Bottom gradient overlay */}
      <LinearGradient
        colors={['rgba(100, 1, 254, 0)', '#6401FE']}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 80,
          pointerEvents: 'none',
        }}
      />
    </Box>
  );
};

const WaitingText = ({ matchFound }: { matchFound: boolean }) => {
  const scaleX = useSharedValue(1);
  const scaleY = useSharedValue(1);
  const opacity = useSharedValue(1);
  const translateY = useSharedValue(0);

  useEffect(() => {
    // Continuous video-like scale X animation
    scaleX.value = withRepeat(
      withSequence(
        withTiming(1.05, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.95, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );

    // Continuous video-like scale Y animation (offset timing)
    scaleY.value = withRepeat(
      withSequence(
        withTiming(1.05, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.95, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, [opacity, scaleX, scaleY, translateY, matchFound]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scaleX: scaleX.value },
      { scaleY: scaleY.value },
      { translateY: translateY.value },
    ],
    opacity: opacity.value,
  }));

  return (
    <Animated.Text
      style={[
        {
          fontSize: 72,
          fontWeight: 'bold',
          color: 'white',
          letterSpacing: 4,
          textAlign: 'center',
          textShadowColor: 'rgba(167, 139, 250, 0.5)',
          textShadowOffset: { width: 0, height: 0 },
          textShadowRadius: 20,
        },
        animatedStyle,
      ]}
    >
      {matchFound ? 'MATCHING COMPLETE' : 'MATCHING'}
    </Animated.Text>
  );
};

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${secs.toString().padStart(2, '0')}s`;
};

const FindingMatchScreen = () => {
  const [countdown, setCountdown] = useState(20 * 60); // 20 minutes in seconds
  const [matchFound, setMatchFound] = useState(false);
  const router = useRouter();

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Matchmaking simulation effect
  useEffect(() => {
    let isMounted = true;

    const findMatch = async () => {
      try {
        await simulateMatchmaking();

        if (isMounted) {
          setMatchFound(true);
        }
      } catch (_error) {
        // Error handled silently
      }
    };

    findMatch();

    return () => {
      isMounted = false;
    };
  }, [router]);

  // Handle navigation to splash-wage screen
  const handleWageComplete = useCallback(() => {
    router.push('/(container)/(app)/(private)/(matchmaking)/opponent-found');
  }, [router]);

  return (
    <ScreenMatchMaking
      leftText={matchFound ? '' : 'Cancel'}
      rightText={`Matchmaking countdown: ${formatTime(countdown)}`}
    >
      <VStack className='flex-1 justify-between px-6 py-8'>
        {/* Main Content */}
        <VStack className='flex-1 items-center justify-center gap-16'>
          {/* Large WAITING Text */}
          <WaitingText matchFound={matchFound} />

          {/* Task List - Infinite Scrolling */}
          <ScrollingTaskList
            matchFound={matchFound}
            onWageComplete={handleWageComplete}
          />
        </VStack>

        {/* Bottom Stats Card */}
      </VStack>
      <Box
        className='mx-2 rounded-2xl p-5'
        style={{ backgroundColor: 'rgba(30, 30, 30, 0.4)' }}
      >
        <VStack className='gap-3'>
          <HStack className='items-center justify-between'>
            <Text className='text-base font-medium text-white'>
              Players online
            </Text>
            <HStack className='items-center gap-2'>
              <Box
                className='h-2 w-2 rounded-full'
                style={{ backgroundColor: '#22c55e' }}
              />
              <Text className='text-lg font-bold text-white'>1,234</Text>
            </HStack>
          </HStack>

          <HStack className='items-center justify-start gap-2'>
            <ClockMatchingIcon
              width={16}
              height={16}
              color='rgba(255, 255, 255, 0.6)'
            />
            <Text className='text-sm text-white opacity-60'>
              Average wait: 1m 10s
            </Text>
          </HStack>

          <HStack className='items-center justify-start gap-2'>
            <TrophyIcon
              width={16}
              height={16}
              color='rgba(255, 255, 255, 0.6)'
            />
            <Text className='text-sm text-white opacity-60'>
              42 active matches
            </Text>
          </HStack>
        </VStack>
      </Box>
    </ScreenMatchMaking>
  );
};

export default FindingMatchScreen;
