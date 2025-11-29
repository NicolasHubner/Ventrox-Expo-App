import Animated, {
  Extrapolate,
  interpolate,
  SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';

import { VStack } from '@components';

import { SelectedLabel } from './SelectedLabel';

type Duration = {
  id: string;
  value: string;
  label: string;
};

type DurationItemProps = {
  duration: Duration;
  index: number;
  scrollX: SharedValue<number>;
  selectedDuration: string;
  itemWidth: number;
  itemSpacing: number;
};

export const DurationItem = ({
  duration,
  index,
  scrollX,
  selectedDuration,
  itemWidth,
  itemSpacing,
}: DurationItemProps) => {
  const animatedStyle = useAnimatedStyle(() => {
    // The scroll offset relative to each item's position
    const inputRange = [
      (index - 1) * (itemWidth + itemSpacing),
      index * (itemWidth + itemSpacing),
      (index + 1) * (itemWidth + itemSpacing),
    ];

    const scale = interpolate(
      scrollX.value,
      inputRange,
      [0.9, 1, 0.9],
      Extrapolate.CLAMP
    );

    const opacity = interpolate(
      scrollX.value,
      inputRange,
      [0.4, 1, 0.4],
      Extrapolate.CLAMP
    );

    return {
      opacity,
      transform: [{ scale }],
    };
  });

  const textAnimatedStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * (itemWidth + itemSpacing),
      index * (itemWidth + itemSpacing),
      (index + 1) * (itemWidth + itemSpacing),
    ];

    const fontSize = interpolate(
      scrollX.value,
      inputRange,
      [50, 80, 50],
      Extrapolate.CLAMP
    );

    const scaleY = interpolate(
      scrollX.value,
      inputRange,
      [1, 1.3, 1],
      Extrapolate.CLAMP
    );

    const scaleX = interpolate(
      scrollX.value,
      inputRange,
      [1, 0.9, 1],
      Extrapolate.CLAMP
    );

    return {
      fontSize,
      lineHeight: fontSize,
      letterSpacing: -1,
      transform: [{ scaleY }, { scaleX }],
    };
  });

  const isSelected = selectedDuration === duration.id;

  return (
    <VStack key={duration.id}>
      <Animated.View
        key={duration.id}
        style={[
          {
            width: itemWidth,
            alignItems: 'center',
            marginTop: 24,
            overflow: 'visible', // Allow content to overflow
          },
          animatedStyle,
        ]}
      >
        {/* Selected label */}
        {isSelected && <SelectedLabel />}

        {/* Text content */}
        <Animated.View
          style={{
            minWidth: 500, // Ensure enough space for scaled text at max size
            alignItems: 'center',
          }}
        >
          <Animated.Text
            className='font-bold'
            numberOfLines={1}
            ellipsizeMode='clip'
            style={[
              {
                color: '#FFFFFF',
                fontWeight: '700',
                includeFontPadding: false, // Remove extra padding
                textAlignVertical: 'center',
                textAlign: 'center',
                width: '100%',
              },
              textAnimatedStyle,
            ]}
          >
            {`${duration.value} ${duration.label}`}
          </Animated.Text>
        </Animated.View>
      </Animated.View>
    </VStack>
  );
};
