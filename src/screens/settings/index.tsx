import { Box, Text } from '@components';
import { ScreenTabs } from '@src/components/Screen/screen-tabs';

import { ScreenCustom } from '../../components/Screen/Screen';

const SettingsScreen = () => (
  <ScreenCustom withSafeAreBottom={false} withSafeAreaTop={false} scrollable>
    <ScreenTabs>
      <Box className='flex-1 items-center justify-center'>
        <Text className='text-2xl text-white'>Settings</Text>
      </Box>
    </ScreenTabs>
  </ScreenCustom>
);

export default SettingsScreen;
