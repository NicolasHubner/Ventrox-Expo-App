import { FontAwesome6 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import InviteBox from '@assets/images/invite.svg';
import Logo from '@assets/images/logo.svg';
import { Box, Pressable, Text } from '@components';

import { ScreenCustom } from '../../components/Screen/Screen';

const InviteScreen = () => {
  const router = useRouter();
  const inviteCode = 'ashwin45690';

  const handleShare = () => {
    router.push('/(container)/(app)/(public)/notifications');
  };

  const handleSkip = () => {
    router.push('/(container)/(app)/(public)/notifications');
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
        <Text className='mb-10 text-center text-3xl font-bold text-white'>
          WAGE FRIENDS AND{'\n'}SHOW WHO&apos;S BOSS.
        </Text>
        <Box className='flex-1 items-center justify-center'>
          <InviteBox style={{ width: 200, height: 200 }} />
        </Box>
        <Box className='mt-auto gap-5'>
          <Text className='text-center text-base text-gray-500'>
            Invite your friends to Wage and earn{'\n'}100XP once they create a
            account.
          </Text>
          <Box className='w-full flex-row items-center rounded-xl border border-gray-500 p-4'>
            <Text className='flex-1 text-base text-white'>
              Wage.com/invite/{inviteCode}
            </Text>
            <Pressable className='p-1'>
              <FontAwesome6 name='copy' size={24} color='white' />
            </Pressable>
          </Box>
          <Pressable
            className='mb-10 h-14 w-full items-center justify-center rounded-3xl bg-white'
            onPress={handleShare}
          >
            <Text className='text-base font-semibold text-black'>
              Share invite
            </Text>
          </Pressable>
        </Box>
      </Box>
    </ScreenCustom>
  );
};

export default InviteScreen;
