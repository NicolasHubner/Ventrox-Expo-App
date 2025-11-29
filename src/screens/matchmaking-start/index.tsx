import { useCallback, useState } from 'react';

import { router } from 'expo-router';
import Animated, {
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import CoinIcon from '@assets/icons/coin.svg';
import { Box, HStack, Text, VStack } from '@components';
import { ButtonMatchmaking } from '@src/components/Button/buttom.matchmaking';
import { ScreenMatchMaking } from '@src/components/Screen/ScreenMatchMaking';
import { useMatchmakingStore } from '@src/store';

// const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const ITEM_HEIGHT = 100;

interface AmountItemProps {
  amount: number;
  index: number;
  scrollY: import('react-native-reanimated').SharedValue<number>;
}

const AmountItem = ({ amount, index, scrollY }: AmountItemProps) => {
  const animatedStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * ITEM_HEIGHT,
      index * ITEM_HEIGHT,
      (index + 1) * ITEM_HEIGHT,
    ];

    const scale = interpolate(
      scrollY.value,
      inputRange,
      [0.5, 1, 0.5],
      'clamp'
    );

    const opacity = interpolate(
      scrollY.value,
      inputRange,
      [0.25, 1, 0.25],
      'clamp'
    );

    const backgroundOpacity = interpolate(
      scrollY.value,
      inputRange,
      [0, 0.1, 0],
      'clamp'
    );

    return {
      transform: [
        { scale: withSpring(scale, { damping: 50, stiffness: 100 }) },
      ],
      opacity: withSpring(opacity, { damping: 15, stiffness: 100 }),
      backgroundColor: `rgba(255, 255, 255, ${backgroundOpacity})`,
      borderRadius: 16,
      paddingHorizontal: 24,
    };
  });

  const textStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * ITEM_HEIGHT,
      index * ITEM_HEIGHT,
      (index + 1) * ITEM_HEIGHT,
    ];

    const fontSize = interpolate(
      scrollY.value,
      inputRange,
      [32, 88, 32],
      'clamp'
    );

    return {
      fontSize,
    };
  });

  return (
    <Animated.View
      style={[
        {
          height: ITEM_HEIGHT,
          justifyContent: 'center',
          alignItems: 'center',
        },
        animatedStyle,
      ]}
    >
      <Animated.Text
        style={[
          {
            color: 'white',
            fontWeight: 'bold',
            textAlign: 'center',
          },
          textStyle,
        ]}
      >
        ${amount}.00
      </Animated.Text>
    </Animated.View>
  );
};

export const MatchmakingStartScreen = () => {
  const { ventroxAmount, setVentroxAmount } = useMatchmakingStore();
  const [selectedAmount, setSelectedAmount] = useState<number>(ventroxAmount);
  const amounts = [5, 10, 15, 25];
  const [balance] = useState<number>(20);
  const scrollY = useSharedValue(0);

  const handleSetSelectedAmount = useCallback(
    (amount: number) => {
      setSelectedAmount(amount);
      setVentroxAmount(amount);
    },
    [setVentroxAmount]
  );

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: event => {
      scrollY.value = event.contentOffset.y;
    },
    onMomentumEnd: event => {
      const index = Math.round(event.contentOffset.y / ITEM_HEIGHT);
      const clampedIndex = Math.max(0, Math.min(amounts.length - 1, index));
      scheduleOnRN(handleSetSelectedAmount, amounts[clampedIndex]);
    },
  });
  return (
    <ScreenMatchMaking
      leftText={`Balance: $${balance.toFixed(2)}`}
      rightText='Top up'
    >
      <Box className='flex-1 gap-12'>
        {/* Insufficient Balance Badge */}
        {balance < selectedAmount ? (
          <Box className='items-center px-6 pb-2 pt-4'>
            <Box className='border-1 items-center justify-center rounded-full border-brand-purple/60 bg-brand-purple/20 px-6 py-3'>
              <HStack className='items-center gap-2'>
                <Text className='text-lg font-medium text-white'>
                  Insufficient balance, top up
                </Text>
                <Box className='h-2 w-2 rounded-full bg-background-red' />
              </HStack>
            </Box>
          </Box>
        ) : (
          <Box className='h-20 items-center' />
        )}

        {/* Amount Display with Vertical Carousel */}
        <Box
          className='items-center justify-center'
          style={{ height: ITEM_HEIGHT * 3 }}
        >
          <Animated.ScrollView
            onScroll={scrollHandler}
            scrollEventThrottle={16}
            snapToInterval={ITEM_HEIGHT}
            decelerationRate='normal'
            showsVerticalScrollIndicator={false}
            style={{
              width: '100%',
            }}
            contentContainerStyle={{
              paddingVertical: ITEM_HEIGHT,
            }}
          >
            {amounts.map((amount, index) => (
              <AmountItem
                key={amount}
                amount={amount}
                index={index}
                scrollY={scrollY}
              />
            ))}
          </Animated.ScrollView>
        </Box>
      </Box>

      {/* Bottom Section */}
      <VStack className='gap-4 px-6'>
        {/* Set Your Stake Card */}
        <VStack className='items-center gap-2 py-4'>
          <Text className='text-xl font-semibold text-white'>
            Set your stake
          </Text>
          <Text className='text-sm text-white opacity-60'>
            Select the amount you want to wage
          </Text>
        </VStack>
        {/* Potential Win Card */}
        <Box
          className='rounded-2xl p-4'
          style={{ backgroundColor: 'rgba(139, 92, 246, 0.3)' }}
        >
          <HStack className='items-center justify-between'>
            <Text className='text-base font-medium text-white'>
              Potential win
            </Text>
            <HStack className='items-center gap-2'>
              <CoinIcon width={20} height={20} />
              <Text className='text-lg font-bold text-white'>
                ${selectedAmount.toFixed(2)}
              </Text>
            </HStack>
          </HStack>
        </Box>
        <ButtonMatchmaking
          onPress={() =>
            router.push(
              '/(container)/(app)/(private)/(matchmaking)/opponent-friend'
            )
          }
          title='Continue'
        />
      </VStack>
    </ScreenMatchMaking>
  );
};
