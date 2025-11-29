import { useEffect } from 'react';

import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import LottieView from 'lottie-react-native';

import { Text } from '@components';
import logoSplashAnimation from '@src/assets/animations/logo-splash-lottie.json';
import { ScreenCustom } from '@src/components';

const SplashWageScreen = () => {
  useEffect(() => {
    setTimeout(() => {
      router.push(
        '/(container)/(app)/(private)/(matchmaking)/match-in-progress'
      );
    }, 3000);
  }, []);

  return (
    <ScreenCustom withSafeAreaTop={false} withSafeAreBottom={false}>
      {/* Animated Background Gradient */}
      <LinearGradient
        colors={[
          '#6401FE',
          '#6401FE',
          '#4A01BF',
          '#2A0070',
          '#150038',
          '#000000',
          '#000000',
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {/* Lottie Logo */}
        <LottieView
          source={logoSplashAnimation}
          autoPlay
          loop
          style={{
            width: 200,
            height: 200,
          }}
        />

        <Text
          className='mt-3 text-center font-neue-montreal-medium text-5xl -tracking-widest text-white'
          style={{ transform: [{ scaleY: 1.22 }] }}
        >
          LET&apos;S WAGE
        </Text>
      </LinearGradient>
    </ScreenCustom>
  );
};

export default SplashWageScreen;
