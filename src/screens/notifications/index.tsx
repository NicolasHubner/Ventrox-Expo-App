import { useRouter } from 'expo-router';

import NotificationIcon from '@assets/images/get-notified.svg';
import Logo from '@assets/images/logo.svg';
import { Box, Pressable, Text } from '@components';

import { ScreenCustom } from '../../components/Screen/Screen';

const NOTIFICATIONS = [
  {
    id: 1,
    name: 'Malcom',
    message: 'Just challenged you!',
    time: '2m',
  },
  {
    id: 2,
    name: 'Christel',
    message: "Let's bet on crypto!",
    time: '9m',
  },
  {
    id: 3,
    name: 'Samantha',
    message: 'Used the thief perk against you!',
    time: '1h',
  },
];

const NotificationsScreen = () => {
  const router = useRouter();

  const handleSkip = () => {
    router.push('/(container)/(app)/(public)/success');
  };

  const handleTurnOn = () => {
    router.push('/(container)/(app)/(public)/success');
  };

  return (
    <ScreenCustom>
      <Box className='mb-10 flex-row items-center justify-center px-5'>
        <Box className='h-10 w-10'>
          <Logo style={{ width: 40, height: 40 }} />
        </Box>
        <Pressable onPress={handleSkip} className='absolute right-5'>
          <Text className='text-base text-gray-500'>Skip</Text>
        </Pressable>
      </Box>
      <Box className='w-full flex-1 px-5'>
        <Text className='mb-2 text-center text-3xl font-bold text-white'>
          GET NOTIFIED
        </Text>
        <Text className='mb-10 text-center text-base text-gray-500'>
          Keep up to date with your live games
        </Text>
        <Box className='relative mb-10 items-center'>
          <NotificationIcon style={{ width: 120, height: 120 }} />
        </Box>
        <Box className='mb-10 gap-3'>
          {NOTIFICATIONS.map(notification => (
            <Box
              key={notification.id}
              className='flex-row items-center rounded-xl bg-white/10 p-3'
            >
              <Box className='flex-1'>
                <Text className='text-base font-semibold text-white'>
                  {notification.name}
                </Text>
                <Text className='text-sm text-gray-500'>
                  {notification.message}
                </Text>
              </Box>
              <Text className='text-xs text-gray-500'>{notification.time}</Text>
            </Box>
          ))}
        </Box>
        <Pressable
          className='mb-10 mt-auto h-14 w-full items-center justify-center rounded-3xl bg-white'
          onPress={handleTurnOn}
        >
          <Text className='text-base font-semibold text-black'>
            Turn on notifications
          </Text>
        </Pressable>
      </Box>
    </ScreenCustom>
  );
};

export default NotificationsScreen;
