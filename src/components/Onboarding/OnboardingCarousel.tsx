import React, { useRef, useState } from 'react';

import {
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
} from 'react-native';

import { Box } from '@components';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export interface OnboardingCarouselProps {
  children: React.ReactNode;
  onSlideChange?: (index: number) => void;
  className?: string;
}

export const OnboardingCarousel = ({
  children,
  onSlideChange,
  className,
}: OnboardingCarouselProps) => {
  const scrollViewRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / SCREEN_WIDTH);

    if (index !== currentIndex) {
      setCurrentIndex(index);
      onSlideChange?.(index);
    }
  };

  return (
    <ScrollView
      ref={scrollViewRef}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      onScroll={handleScroll}
      scrollEventThrottle={16}
      className={className}
    >
      {React.Children.map(children, (child, index) => (
        <Box key={index} style={{ width: SCREEN_WIDTH }}>
          {child}
        </Box>
      ))}
    </ScrollView>
  );
};
