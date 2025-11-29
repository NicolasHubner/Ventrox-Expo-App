import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

import CoinIcon from '@assets/icons/coin.svg';
import BronzeTrophy from '@assets/images/bronze-trophy.svg';
import LogoPurple from '@assets/images/logo-purple.svg';
import { BellIcon, Box, Pressable, Text } from '@components';
import {
  Assassin,
  Flame,
  Flip,
  Fortress,
  Guard,
  Ice,
  Juiced,
  Shadow,
  Spotlight,
  Thief,
  UserIcon,
  Wipe,
} from '@src/assets';
import { ScreenTabs } from '@src/components/Screen/screen-tabs';

import { ScreenCustom } from '../../components/Screen/Screen';

const perksData = [
  {
    id: 1,
    icon: Guard,
    title: 'Guard',
    subtitle: 'Steals 1% of opponent total asset',
    gradientColors: ['#6401FE', '#AE00FF'] as const,
    cost: 25,
  },
  {
    id: 2,
    icon: Ice,
    title: 'Ice',
    subtitle: 'Get your rewards',
    gradientColors: ['#6401FE', '#AE00FF'] as const,
    cost: 25,
  },
  {
    id: 3,
    icon: Flame,
    title: 'Flame',
    subtitle: 'Claim your prize',
    gradientColors: ['#6401FE', '#AE00FF'] as const,
    cost: 25,
  },
  {
    id: 4,
    icon: Shadow,
    title: 'Shadow',
    subtitle: 'Earn more points',
    gradientColors: ['#6401FE', '#AE00FF'] as const,
    cost: 25,
  },
  {
    id: 5,
    icon: Spotlight,
    title: 'Spotlight',
    subtitle: 'Unlock perks',
    gradientColors: ['#6401FE', '#AE00FF'] as const,
    cost: 25,
  },
  {
    id: 6,
    icon: Flip,
    title: 'Flip',
    subtitle: 'Win exclusive prizes',
    gradientColors: ['#6401FE', '#AE00FF'] as const,
    cost: 25,
  },
  {
    id: 7,
    icon: Juiced,
    title: 'Juiced',
    subtitle: 'Win exclusive prizes',
    gradientColors: ['#6401FE', '#AE00FF'] as const,
    cost: 25,
  },
  {
    id: 8,
    icon: Fortress,
    title: 'Fortress',
    subtitle: 'Win exclusive prizes',
    gradientColors: ['#6401FE', '#AE00FF'] as const,
    cost: 25,
  },
  {
    id: 9,
    icon: Wipe,
    title: 'Wipe',
    subtitle: 'Win exclusive prizes',
    gradientColors: ['#6401FE', '#AE00FF'] as const,
    cost: 25,
  },
  {
    id: 10,
    icon: Assassin,
    title: 'Assassin',
    subtitle: 'Win exclusive prizes',
    gradientColors: ['#6401FE', '#AE00FF'] as const,
    cost: 25,
  },
  {
    id: 11,
    icon: Thief,
    title: 'Thief',
    subtitle: 'Win exclusive prizes',
    gradientColors: ['#6401FE', '#AE00FF'] as const,
    cost: 25,
  },
];

export const PerksScreen = () => {
  const router = useRouter();

  return (
    <ScreenCustom
      withSafeAreBottom={false}
      withSafeAreaTop={false}
      bounces={false}
      scrollable
    >
      <ScreenTabs>
        <Box className='mb-10 w-full flex-row items-center justify-between px-5'>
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

        <Box className='px-5 pb-5'>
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
              <Text className='text-3xl font-bold text-white'>125 $CPS</Text>
            </Box>
          </Box>
          <Box className='mt-5 flex-row flex-wrap items-center justify-between gap-4 px-2'>
            {perksData.map(perk => {
              const IconComponent = perk.icon;
              return (
                <Box key={perk.id}>
                  <Box
                    style={{
                      position: 'relative',
                      width: 165.5,
                      height: 165.5,
                    }}
                  >
                    <LinearGradient
                      colors={perk.gradientColors}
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
                      <IconComponent width={135} height={135} />
                    </Box>
                  </Box>
                  <Text className='mt-2 text-[16px] font-medium text-white'>
                    {perk.title}
                  </Text>
                  <Text className='text-[12px] text-[#FFFFFF80]'>
                    {perk.subtitle}
                  </Text>
                  <Box className='flex-row items-center gap-1'>
                    <Text className='text-[12px] text-[#FFFFFF]'>
                      x 0 Owned Cost:
                    </Text>
                    <CoinIcon />
                    <Text className='font-medium text-[#FFFFFF]'>
                      {perk.cost}
                    </Text>
                    <Text className='text-[12px] text-[#FFFFFF80]'>Chips</Text>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      </ScreenTabs>
    </ScreenCustom>
  );
};

export default PerksScreen;
