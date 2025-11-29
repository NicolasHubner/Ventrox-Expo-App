import { useRef, useState } from 'react';

import { Dimensions } from 'react-native';

import { useRouter } from 'expo-router';
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';

import { Box, Text, VStack } from '@components';
import { WagerTimeIcon } from '@src/assets';
import { ButtonMatchmaking } from '@src/components/Button/buttom.matchmaking';
import { ScreenMatchMaking } from '@src/components/Screen/ScreenMatchMaking';
import { useMatchmakingStore, type DurationType } from '@src/store';

import { DurationItem } from './components';

type Duration = {
  id: string;
  value: string;
  label: string;
};

const durations: Duration[] = [
  { id: '1h', value: '1', label: 'HOUR' },
  { id: '2h', value: '2', label: 'HOURS' },
  { id: '4h', value: '4', label: 'HOURS' },
];

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const ITEM_WIDTH = 240;
const ITEM_SPACING = 10;
const PADDING_HORIZONTAL = (SCREEN_WIDTH - ITEM_WIDTH) / 2;

export const DurationScreen = () => {
  const router = useRouter();
  const { duration, setDuration } = useMatchmakingStore();
  const [selectedDuration, setSelectedDuration] = useState<string>(
    duration || '1h'
  );
  const scrollX = useSharedValue(0);
  const scrollViewRef = useRef<Animated.ScrollView>(null);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: event => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const handleMomentumScrollEnd = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;

    // The contentOffset starts at a negative value because of paddingHorizontal
    // We need to add the padding back to get the actual item position
    const adjustedOffset = offsetX + PADDING_HORIZONTAL;
    const index = Math.round(adjustedOffset / (ITEM_WIDTH + ITEM_SPACING));

    const clampedIndex = Math.max(0, Math.min(index, durations.length - 1));

    if (durations[clampedIndex]) {
      setSelectedDuration(durations[clampedIndex].id);
      setDuration(durations[clampedIndex].id as DurationType);
    }
  };

  return (
    <ScreenMatchMaking>
      <Box className='mb-8 items-center'>
        <Box
          className='items-center justify-center rounded-3xl p-6'
          style={{
            minHeight: 100,
            minWidth: 200,
          }}
        >
          <WagerTimeIcon width={68} height={68} />
          <Text className='mt-3 text-lg font-bold uppercase text-white opacity-70'>
            Wager Time
          </Text>
        </Box>
      </Box>
      <VStack className='flex-1 items-center justify-center'>
        <Animated.ScrollView
          ref={scrollViewRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={ITEM_WIDTH + ITEM_SPACING}
          decelerationRate='fast'
          onScroll={scrollHandler}
          scrollEventThrottle={16}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          contentContainerStyle={{
            paddingHorizontal: PADDING_HORIZONTAL,
            gap: ITEM_SPACING,
          }}
        >
          {durations.map((durationOption, index) => (
            <DurationItem
              key={durationOption.id}
              duration={durationOption}
              index={index}
              scrollX={scrollX}
              selectedDuration={selectedDuration}
              itemWidth={ITEM_WIDTH}
              itemSpacing={ITEM_SPACING}
            />
          ))}
        </Animated.ScrollView>
      </VStack>

      {/* Bottom Section */}
      <VStack className='gap-4 pb-8'>
        <VStack className='items-center gap-1'>
          <Text className='text-lg font-semibold text-white'>
            Select match duration
          </Text>
          <Text className='text-sm text-white opacity-70'>
            How long should the match last?
          </Text>
        </VStack>

        <ButtonMatchmaking
          onPress={() =>
            router.push('/(container)/(app)/(private)/(matchmaking)/summary')
          }
          title='Continue'
        />
      </VStack>
    </ScreenMatchMaking>
  );
};
