import React from 'react';

import { TouchableOpacity } from 'react-native';

import { router } from 'expo-router';

import { ArrowLeftIcon, Box, Text } from '@components';

import type { ScreenProps } from '../Screen';

//Avoid circular dependencies
type ScreenHeaderProps = Pick<
  ScreenProps,
  'title' | 'canGoBack' | 'screenGoBack'
> & {
  paddingHorizontal?: string;
};

export const ScreenHeader = ({
  title,
  canGoBack,
  paddingHorizontal,
  screenGoBack,
}: ScreenHeaderProps) => {
  if (!title && !canGoBack) {
    return null;
  }

  const handleGoBack = () => {
    if (screenGoBack) {
      router.navigate(screenGoBack);
    } else {
      router.back();
    }
  };

  // If only back button, render it positioned absolutely in corner
  if (canGoBack && !title) {
    return (
      //TODO: fix the top and left values for different screen sizes
      <Box className='absolute left-5 top-10 z-10'>
        <TouchableOpacity onPress={handleGoBack}>
          <Box className='h-10 w-10 items-center justify-center rounded-2xl'>
            <ArrowLeftIcon color='white' />
          </Box>
        </TouchableOpacity>
      </Box>
    );
  }

  // If title exists, render full header
  return (
    <Box
      className={`mb-2 mt-4 w-full flex-row items-center justify-between ${paddingHorizontal || 'px-12'}`}
    >
      {canGoBack && (
        <TouchableOpacity onPress={handleGoBack}>
          <Box className='h-10 w-10 items-center justify-center rounded-2xl bg-white/10'>
            <ArrowLeftIcon />
          </Box>
        </TouchableOpacity>
      )}
      {title && (
        <Text className='flex-1 text-center text-xl font-semibold text-white'>
          {title}
        </Text>
      )}
      {title && canGoBack && <Box className='w-10' />}
    </Box>
  );
};
