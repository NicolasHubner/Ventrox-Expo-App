import { useEffect, useState } from 'react';

import { useRouter } from 'expo-router';
import { Easing, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';

import { Pressable } from '@/components/ui/pressable';
import { Box, HStack, Text, VStack } from '@components';
import {
  At,
  Avatar1,
  Avatar4,
  Emoji1,
  Emoji2,
  Emoji3,
  Guard,
  LogoPurple,
  Sabotage,
  Smile,
  Thief,
} from '@src/assets';
import { OrbitingIcon } from '@src/components';
import { ButtonMatchmaking } from '@src/components/Button/buttom.matchmaking';
import { ScreenMatchMaking } from '@src/components/Screen/ScreenMatchMaking';
import { useMatchmakingStore, type OpponentType } from '@src/store';

const INNER_ORBIT_RADIUS = 140;
const OUTER_ORBIT_RADIUS = 210;
const ICON_SIZE = 72;

interface ToggleButtonProps {
  label: 'Friends' | 'Random';
  value: 'friends' | 'random';
  selectedOpponent: 'friends' | 'random';
  onPress: (value: 'friends' | 'random') => void;
}

const ToggleButton = ({
  label,
  value,
  selectedOpponent,
  onPress,
}: ToggleButtonProps) => {
  const isSelected = selectedOpponent === value;

  const backgroundClass = isSelected ? 'bg-white' : 'bg-[#5c0ad7]';
  const textClass = isSelected ? 'text-black' : 'text-white';

  return (
    <Pressable onPress={() => onPress(value)}>
      <Box
        className={`flex items-center justify-center rounded-full px-8 py-3 ${backgroundClass} `}
      >
        <Text className={`text-base font-semibold ${textClass}`}>{label}</Text>
      </Box>
    </Pressable>
  );
};

const outerIcons = [
  { Icon: Guard, size: 72 },
  { Icon: Avatar1, size: 46 },
  { Icon: Thief, size: 72 },
  { Icon: Avatar4, size: 46 },
];
const innerIcons = [Emoji1, Smile, Emoji2, At, Emoji3, Sabotage];

export const OpponentFriendScreen = () => {
  const router = useRouter();
  const { opponentType, setOpponentType } = useMatchmakingStore();
  const rotation = useSharedValue(0);
  const [selectedOpponent, setSelectedOpponent] = useState<OpponentType>(
    opponentType || 'random'
  );

  const handleOpponentSelect = (type: OpponentType) => {
    setSelectedOpponent(type);
    setOpponentType(type);
  };

  useEffect(() => {
    rotation.value = withTiming(360000, {
      duration: 20000000, // 360000 degrees over proportional time
      easing: Easing.linear,
    });
  }, [rotation]);

  return (
    <ScreenMatchMaking>
      {/* Orbiting Animation */}
      <Box className='flex-1 items-center justify-center pt-4'>
        <Box
          className='relative items-center justify-center'
          style={{
            width: OUTER_ORBIT_RADIUS * 2 + ICON_SIZE,
            height: OUTER_ORBIT_RADIUS * 2 + ICON_SIZE,
          }}
        >
          {/* Orbit Rings Visual with Gradient */}
          <Svg
            width={OUTER_ORBIT_RADIUS * 2 + ICON_SIZE}
            height={OUTER_ORBIT_RADIUS * 2 + ICON_SIZE}
            style={{
              position: 'absolute',
            }}
          >
            <Defs>
              <LinearGradient
                id='innerOrbitGradient'
                x1='0%'
                y1='0%'
                x2='0%'
                y2='100%'
              >
                <Stop offset='0%' stopColor='#FFFFFF' stopOpacity='0.9' />
                <Stop offset='50%' stopColor='#FFFFFF' stopOpacity='0.35' />
                <Stop offset='100%' stopColor='#FFFFFF' stopOpacity='0.05' />
              </LinearGradient>
              <LinearGradient
                id='outerOrbitGradient'
                x1='0%'
                y1='0%'
                x2='0%'
                y2='100%'
              >
                <Stop offset='0%' stopColor='#FFFFFF' stopOpacity='0.4' />
                <Stop offset='50%' stopColor='#FFFFFF' stopOpacity='0.15' />
                <Stop offset='100%' stopColor='#FFFFFF' stopOpacity='0.01' />
              </LinearGradient>
            </Defs>
            {/* Outer Orbit Ring */}
            <Circle
              cx={(OUTER_ORBIT_RADIUS * 2 + ICON_SIZE) / 2}
              cy={(OUTER_ORBIT_RADIUS * 2 + ICON_SIZE) / 2}
              r={OUTER_ORBIT_RADIUS}
              stroke='url(#outerOrbitGradient)'
              strokeWidth={2}
              fill='none'
            />
            {/* Inner Orbit Ring */}
            <Circle
              cx={(OUTER_ORBIT_RADIUS * 2 + ICON_SIZE) / 2}
              cy={(OUTER_ORBIT_RADIUS * 2 + ICON_SIZE) / 2}
              r={INNER_ORBIT_RADIUS}
              stroke='url(#innerOrbitGradient)'
              strokeWidth={2}
              fill='none'
            />
          </Svg>
          {outerIcons.map(({ Icon, size }, index) => (
            <OrbitingIcon
              key={`outer-${index}`}
              index={index}
              rotation={rotation}
              IconComponent={Icon}
              orbitRadius={OUTER_ORBIT_RADIUS}
              totalIcons={outerIcons.length}
              iconSize={size}
            />
          ))}
          {innerIcons.map((Icon, index) => (
            <OrbitingIcon
              key={`inner-${index}`}
              index={index}
              rotation={rotation}
              IconComponent={Icon}
              orbitRadius={INNER_ORBIT_RADIUS}
              totalIcons={innerIcons.length}
              iconSize={72}
            />
          ))}
          <Box
            className='z-10 h-[120px] w-[120px] items-center justify-center rounded-full border-4 border-white/30'
            style={{
              backgroundColor: '#5c0ad7',
              shadowColor: '#8B5CF6',
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: 0.6,
              shadowRadius: 25,
              elevation: 15,
            }}
          >
            <LogoPurple width={60} height={60} />
          </Box>
        </Box>
      </Box>
      {/* Bottom Section */}
      <VStack className='gap-4 pb-8'>
        <VStack className='items-center gap-3'>
          <Text className='text-lg font-semibold text-white'>
            Who would you want to play?
          </Text>
          <Text className='text-sm text-white opacity-70'>
            Select your opponent
          </Text>
          <HStack className='gap-3'>
            <ToggleButton
              label='Friends'
              value='friends'
              selectedOpponent={selectedOpponent}
              onPress={handleOpponentSelect}
            />
            <ToggleButton
              label='Random'
              value='random'
              selectedOpponent={selectedOpponent}
              onPress={handleOpponentSelect}
            />
          </HStack>
        </VStack>
        <ButtonMatchmaking
          onPress={() =>
            router.push('/(container)/(app)/(private)/(matchmaking)/market')
          }
          title='Continue'
        />
      </VStack>
    </ScreenMatchMaking>
  );
};
