import { FlatList } from 'react-native';

import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Circle, Svg } from 'react-native-svg';

import Invite from '@assets/images/invite.svg';
import LogoPurple from '@assets/images/logo-purple.svg';
import OnboardSuccess from '@assets/images/onboard-success.svg';
import Perk from '@assets/images/perk.svg';
import { Box, Pressable, Text } from '@components';
import { BlankTourGuide, CheckTourGuide } from '@src/assets';

import { ScreenCustom } from '../../components/Screen/Screen';

const TourGuideScreen = () => (
  <ScreenCustom canGoBack>
    <Box className='mt-5 flex-row items-center justify-center px-5 pb-5'>
      <LogoPurple width={32} height={32} />
    </Box>
    <Box className='items-center px-5'>
      <Box className='relative mb-1 mt-1 items-center justify-center'>
        <Svg
          width={140}
          height={140}
          style={{ transform: [{ rotate: '-90deg' }] }}
        >
          <Circle
            cx={70}
            cy={70}
            r={60}
            stroke='#333'
            strokeWidth={12}
            fill='transparent'
          />
          <Circle
            cx={70}
            cy={70}
            r={60}
            stroke='#7C3AED'
            strokeWidth={12}
            fill='transparent'
            strokeDasharray={`${2 * Math.PI * 60}`}
            strokeDashoffset={`${2 * Math.PI * 60 * (1 - 1 / 3)}`}
            strokeLinecap='round'
          />
        </Svg>
        <Box className='absolute items-center'>
          <Text className='text-2xl font-bold text-white'>1/3</Text>
        </Box>
      </Box>
      <Box className='mt-5 flex-row items-center self-center rounded-full bg-background-gray px-3 py-1.5'>
        <FontAwesome
          name='bolt'
          size={16}
          color='#fff'
          style={{ marginRight: 8 }}
        />
        <Text className='text-base font-medium text-white'>Tour guide</Text>
      </Box>
      <Box className='items-center'>
        <Text
          className='text-center text-5xl font-semibold text-white'
          style={{ transform: [{ scaleY: 1.3 }], marginTop: 32 }}
        >
          GET STARTED{'\n'}WITH WAGE
        </Text>
        <Text
          className='text-lg font-medium text-gray-500'
          style={{ marginTop: 12 }}
        >
          No time to waste
        </Text>
      </Box>
    </Box>
    <FlatList
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      style={{ marginTop: 30, paddingHorizontal: 20 }}
      ItemSeparatorComponent={() => <Box className='w-5' />}
      data={[
        {
          id: 'invite',
          title: 'INVITE YOUR FRIENDS TO PLAY WAGE WITH YOU!',
          buttonText: 'Invite friends',
          disabled: false,
        },
        {
          id: 'perk',
          title: 'GET A PERK NOW WITH YOUR FRIENDS',
          buttonText: 'Get a perk',
          disabled: true,
        },
        {
          id: 'play',
          title: 'START A NEW GAME WITH YOUR FRIENDS OR A STRANGER',
          buttonText: 'Start a game',
          disabled: true,
        },
      ]}
      renderItem={({ item }) => (
        <Pressable
          className='items-center justify-around rounded-2xl bg-background-slate px-4 py-2'
          style={{ width: 215, height: 275 }}
        >
          <Text className='mb-4 w-full flex-wrap text-left text-xl font-bold text-white'>
            {item.title}
          </Text>
          <Box className='h-30 mb-4 w-full items-start justify-center'>
            {item.id === 'invite' && <Invite width={120} height={120} />}
            {item.id === 'perk' && <Perk width={120} height={120} />}
            {item.id === 'play' && <OnboardSuccess width={120} height={120} />}
          </Box>
          <Box className='w-full flex-row items-center justify-between'>
            <Box className='mt-auto flex-row items-center gap-2 self-start rounded-full bg-background-iron px-4 py-2.5'>
              <FontAwesome
                name='bolt'
                size={16}
                color='#fff'
                style={{ marginRight: 4 }}
              />
              <Text className='text-base font-medium text-white'>
                {item.buttonText}
              </Text>
            </Box>

            {item.disabled && <BlankTourGuide width={24} height={24} />}
            {!item.disabled && <CheckTourGuide width={24} height={24} />}
          </Box>
        </Pressable>
      )}
      keyExtractor={item => item.id}
    />
  </ScreenCustom>
);

export default TourGuideScreen;
