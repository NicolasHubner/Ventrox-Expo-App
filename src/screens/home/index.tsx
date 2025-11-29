import React, { useState } from 'react';

import { Dimensions, FlatList, TouchableOpacity } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

import BronzeTrophy from '@assets/images/bronze-trophy.svg';
import CaretRight from '@assets/images/caret-right.svg';
import LogoPurple from '@assets/images/logo-purple.svg';
import Spotlight from '@assets/images/spotlight.svg';
import { BellIcon, Box, Pressable, Text } from '@components';
import { LogoSilver, Smile, Thief, UserIcon } from '@src/assets';
import { ScreenTabs } from '@src/components/Screen/screen-tabs';

import { ScreenCustom } from '../../components/Screen/Screen';

const CAROUSEL_DATA = [
  {
    title: 'Get up to C$ 200.00',
    description:
      'Refer your friends and earn more in game currency to use in matches',
  },
  {
    title: 'Win Big Rewards',
    description: 'Compete in matches and earn currency for every victory',
  },
  {
    title: 'Level Up Fast',
    description: 'Complete daily challenges to unlock exclusive bonuses',
  },
  {
    title: 'Join Tournaments',
    description: 'Participate in weekly tournaments for massive prizes',
  },
];

type CarouselItem = {
  title: string;
  description: string;
};

const CarouselCard = React.memo(
  ({ item, slideWidth }: { item: CarouselItem; slideWidth: number }) => (
    <Box
      style={{
        width: slideWidth,
        marginHorizontal: 20,
      }}
    >
      <Box className='min-h-[88px] rounded-3xl bg-white/5 px-4 py-3'>
        <Text className='mb-4 text-2xl font-bold text-white'>{item.title}</Text>
        <Text className='text-base text-gray-400'>{item.description}</Text>
      </Box>
    </Box>
  )
);

CarouselCard.displayName = 'CarouselCard';

export const HomeScreen = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const screenWidth = Dimensions.get('window').width;
  const slideWidth = screenWidth - 40;
  const router = useRouter();

  const handleScroll = (event: any) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(contentOffsetX / slideWidth);
    setCurrentSlide(currentIndex);
  };

  return (
    <ScreenCustom
      scrollable
      withSafeAreBottom={false}
      withSafeAreaTop={false}
      bounces={false}
    >
      <ScreenTabs paddingHorizontal>
        <Box className='mb-10 w-full flex-row items-center justify-between'>
          <Pressable
            onPress={() =>
              router.push('/(container)/(app)/(public)/notifications-manager')
            }
            className='h-8 w-8 items-center justify-center rounded-full bg-white/10 p-1.5'
          >
            <BellIcon width={20} height={20} />
          </Pressable>
          <LogoPurple width={32} height={32} />
          <Box className='h-8 w-8 items-center justify-center rounded-full bg-white/10 p-1.5'>
            <UserIcon width={20} height={20} />
          </Box>
        </Box>
        <Box className='mb-5 w-full'>
          <FlatList
            data={CAROUSEL_DATA}
            renderItem={({ item }) => (
              <CarouselCard item={item} slideWidth={slideWidth} />
            )}
            keyExtractor={(_, index) => index.toString()}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={handleScroll}
            scrollEventThrottle={16}
            style={{ width: screenWidth, marginLeft: -24 }}
          />
          <Box className='mt-5 flex-row items-center justify-center gap-2'>
            {CAROUSEL_DATA.map((_, index) => (
              <Box
                key={index}
                className={`h-2 w-2 rounded ${
                  currentSlide === index ? 'bg-purple-500' : 'bg-gray-600'
                }`}
              />
            ))}
          </Box>
        </Box>
        <Box className='pb-5'>
          <Box
            className='inline-flex w-[136px] flex-row items-center gap-2 rounded-2xl bg-background-slate px-3 py-2'
            style={{ height: 34 }}
          >
            <Text className='font-medium text-white'>Bronze tier</Text>
            <BronzeTrophy width={15} height={18} />
            <Text className='font-medium text-gray-500'>0xp</Text>
          </Box>
          <Box className='mt-5 flex-row items-center justify-between gap-8'>
            <Box>
              <Text className='text-3xl font-bold text-white'>C$1,345.35</Text>
              <Text className='mt-1 text-base font-medium text-gray-500'>
                Total balance
              </Text>
            </Box>
            <Pressable className='rounded-2xl bg-background-slate px-4 py-1'>
              <Text className='text-lg font-medium text-white'>
                + Earn $CPS
              </Text>
            </Pressable>
          </Box>
          <Box className='mt-5 flex-row items-center justify-between gap-4 px-3'>
            <Box>
              <Box
                style={{ position: 'relative', width: 165.5, height: 165.5 }}
              >
                <LinearGradient
                  colors={['#6401FE', '#AE00FF']}
                  start={{ x: 0.5, y: 0 }}
                  end={{ x: 0.5, y: 1 }}
                  style={{
                    width: 165.5,
                    height: 165.5,
                    borderRadius: 24,
                  }}
                />
                <Box
                  style={{
                    position: 'absolute',
                    top: (165.5 - 135) / 2,
                    left: (165.5 - 135) / 2,
                  }}
                >
                  <Thief width={135} height={135} />
                </Box>
              </Box>
              <Box className='items-center justify-center font-medium'>
                <Text className='mt-2 font-medium text-white'>
                  Start a game
                </Text>
                <Text className='text-gray-400'>Get your reward</Text>
              </Box>
            </Box>
            <Box>
              <Box
                style={{ position: 'relative', width: 165.5, height: 165.5 }}
              >
                <LinearGradient
                  colors={['#6401FE', '#AE00FF']}
                  start={{ x: 0.5, y: 0 }}
                  end={{ x: 0.5, y: 1 }}
                  style={{
                    width: 165.5,
                    height: 165.5,
                    borderRadius: 24,
                  }}
                />
                <Box
                  style={{
                    position: 'absolute',
                    top: (165.5 - 135) / 2,
                    left: (165.5 - 135) / 2,
                  }}
                >
                  <Smile width={135} height={135} />
                </Box>
              </Box>
              <Box className='items-center justify-center font-medium'>
                <Text className='mt-2 text-white'>Invite friends</Text>
                <Text className='text-gray-400'>Get your rewards</Text>
              </Box>
            </Box>
          </Box>
          <Box className='mt-5 items-center rounded-2xl py-5'>
            <Text className='mb-10 text-center text-2xl font-bold text-white'>
              NO MATCHES PLAYED YET
            </Text>
            <Box className='h-35 mb-5 items-center justify-center'>
              <LogoSilver width={140} height={140} />
            </Box>
            <Box className='w-full items-center justify-center'>
              <Text className='text-white'>Play your first match</Text>
            </Box>
          </Box>
        </Box>
        <Box className='mb-4 w-full items-center rounded-2xl bg-background-slate p-5'>
          <Text className='mb-10 self-start text-left text-2xl font-bold text-white'>
            NO MATCHES PLAYED YET
          </Text>
          <Box className='h-35 mb-5 items-center justify-center'>
            <Spotlight width={140} height={140} />
          </Box>
          <TouchableOpacity
            onPress={() =>
              router.push('/(container)/(app)/(private)/tour-guide')
            }
          >
            <Box className='w-full flex-row items-center justify-between px-2.5'>
              <Text className='text-gray-500'>Finish tour guide</Text>
              <CaretRight width={16} height={16} />
            </Box>
          </TouchableOpacity>
        </Box>
      </ScreenTabs>
    </ScreenCustom>
  );
};

export default HomeScreen;
