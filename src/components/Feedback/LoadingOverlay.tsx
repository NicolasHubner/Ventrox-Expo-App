import React from 'react';

import { Modal } from 'react-native';

import { Box, VStack, Spinner, Text } from '@components';

export interface LoadingOverlayProps {
  visible: boolean;
  message?: string;
  transparent?: boolean;
  backgroundColor?: string;
}

export const LoadingOverlay = ({
  visible,
  message = 'Loading...',
  transparent = true,
  backgroundColor = 'rgba(0, 0, 0, 0.7)',
}: LoadingOverlayProps) => (
  <Modal
    visible={visible}
    transparent={transparent}
    animationType='fade'
    statusBarTranslucent
  >
    <Box
      className='flex-1 items-center justify-center'
      style={{ backgroundColor }}
    >
      <VStack className='items-center gap-4 rounded-2xl bg-background-900 px-8 py-6'>
        <Spinner size='large' color='white' />
        {message && <Text className='text-center text-white'>{message}</Text>}
      </VStack>
    </Box>
  </Modal>
);
