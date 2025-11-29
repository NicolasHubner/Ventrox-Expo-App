import React, { useEffect, useRef } from 'react';

import { Animated, Dimensions } from 'react-native';

import { useRouter } from 'expo-router';

import GetNotified from '@assets/images/get-notified.svg';
import Logo from '@assets/images/logo.svg';
import Onboard1 from '@assets/images/onboard-1.svg';
import OnboardSuccess from '@assets/images/onboard-success.svg';
import { Box, Text } from '@components';
import { ButtonCustom } from '@src/components/Button/buttom.custom';

import { ScreenCustom } from '../../components/Screen/Screen';

const { width } = Dimensions.get('window');

const SCREENS = [
  {
    id: 1,
    text: 'WIN REAL MONEY\nPLAYING GAMES',
    subtext: 'Invite friends or play strangers',
    Image: Onboard1,
  },
  {
    id: 2,
    text: 'WHO KNOWS MORE\nABOUT CRYPTO?',
    subtext: 'You think you can beat your friends?',
    Image: GetNotified,
  },
  {
    id: 3,
    text: 'YOU THINK YOU\nBETTER HUH?',
    subtext: "Well, let's find out how smart you are",
    Image: OnboardSuccess,
  },
];

const OnboardingScreen = () => {
  const scrollX = useRef(new Animated.Value(0)).current;
  const scrollViewRef = useRef<any>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const position = Animated.divide(scrollX, width);
  const router = useRouter();

  const scrollTo = (index: number, animated: boolean = true) => {
    scrollViewRef.current?.scrollTo({
      x: index * width,
      animated,
    });
  };

  const handleComplete = () => {
    router.push('/(container)/(app)/(public)/create-account');
  };

  const resetTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    let currentIdx = 0;
    timerRef.current = setInterval(() => {
      const nextIndex = currentIdx === SCREENS.length - 1 ? 0 : currentIdx + 1;
      scrollTo(nextIndex, nextIndex !== 0);
      currentIdx = nextIndex;
    }, 3000);
  };

  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
    { useNativeDriver: true }
  );

  const handleMomentumScrollEnd = () => {
    resetTimer();
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ScreenCustom>
      <Box className='pt-15 mb-10 flex-row items-center justify-center px-5'>
        <Logo style={{ width: 40, height: 40 }} />
      </Box>
      <Animated.ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled
        onScroll={handleScroll}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        scrollEventThrottle={16}
        decelerationRate='fast'
      >
        {SCREENS.map((screen, index) => {
          const inputRange = [
            (index - 1) * width,
            index * width,
            (index + 1) * width,
          ];

          const scale = scrollX.interpolate({
            inputRange,
            outputRange: [0.8, 1, 0.8],
            extrapolate: 'clamp',
          });

          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.3, 1, 0.3],
            extrapolate: 'clamp',
          });

          const translateY = scrollX.interpolate({
            inputRange,
            outputRange: [50, 0, 50],
            extrapolate: 'clamp',
          });

          return (
            <Box
              key={screen.id}
              className='flex-1 justify-between px-5'
              style={{ width }}
            >
              <Animated.View
                className='mt-25 flex-1 items-center justify-center'
                style={{
                  transform: [{ scale }],
                  opacity,
                }}
              >
                {React.createElement(screen.Image, {
                  style: { width: width * 0.8, height: width * 0.8 },
                })}
              </Animated.View>

              <Animated.View
                className='mb-5 items-center'
                style={{
                  opacity,
                  transform: [{ translateY }],
                }}
              >
                <Text className='mb-2 text-center text-4xl font-bold text-white'>
                  {screen.text}
                </Text>
                <Text className='text-center text-lg text-gray-500'>
                  {screen.subtext}
                </Text>
              </Animated.View>
              <Box className='items-center pb-12'>
                <Box className='mb-7 flex-row'>
                  {SCREENS.map((_, i) => {
                    const dotOpacity = position.interpolate({
                      inputRange: [i - 1, i, i + 1],
                      outputRange: [0.3, 1, 0.3],
                      extrapolate: 'clamp',
                    });

                    const dotScale = position.interpolate({
                      inputRange: [i - 1, i, i + 1],
                      outputRange: [0.8, 1.2, 0.8],
                      extrapolate: 'clamp',
                    });

                    return (
                      <Animated.View
                        key={i}
                        className='mx-1 h-2 w-2 rounded-full bg-white'
                        style={{
                          opacity: dotOpacity,
                          transform: [{ scale: dotScale }],
                        }}
                      />
                    );
                  })}
                </Box>
              </Box>
            </Box>
          );
        })}
      </Animated.ScrollView>
      <ButtonCustom onPress={handleComplete} title='Get Started' />
      <ButtonCustom
        onPress={() => router.push('/(container)/(app)/(private)/(tabs)')}
        title='Skip Home'
      />
    </ScreenCustom>
  );
};

export default OnboardingScreen;
