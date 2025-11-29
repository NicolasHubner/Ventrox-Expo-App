import { useRouter } from 'expo-router';

import Logo from '@assets/images/logo.svg';
import SuccessIcon from '@assets/images/onboard-success.svg';
import { Box, Button, Text } from '@components';

import { ScreenCustom } from '../../components/Screen/Screen';

const SuccessScreen = () => {
  const router = useRouter();

  const handleOpenApp = () => {
    router.push('/(container)/(app)/(private)/(tabs)');
  };

  return (
    <ScreenCustom
      canGoBack
      screenGoBack='/(container)/(app)/(public)/notifications'
    >
      <Box className='mb-10 flex-row items-center justify-center px-5'>
        <Box className='h-10 w-10'>
          <Logo style={{ width: 40, height: 40 }} />
        </Box>
      </Box>
      <Box className='w-full flex-1 justify-between px-5'>
        <Box className='items-center'>
          <Text className='text-center text-3xl font-bold text-white'>
            GREAT{'\n'}SUCCESS!
          </Text>
          <Text className='mb-1 text-center text-base text-gray-500'>
            We have set up your account, go play now!
          </Text>
          <Box className='h-80 w-80'>
            <SuccessIcon style={{ width: 300, height: 300 }} />
          </Box>
        </Box>

        <Button
          className='mb-10 h-14 w-full items-center justify-center rounded-3xl bg-white'
          onPress={handleOpenApp}
        >
          <Text className='text-base font-semibold text-black'>Open app</Text>
        </Button>
      </Box>
    </ScreenCustom>
  );
};

export default SuccessScreen;
