import React from 'react';

import type { ImageSourcePropType } from 'react-native';

import { VStack, Center, Image, Text } from '@components';

export interface OnboardingSlideProps {
  title: string;
  description: string;
  image?: ImageSourcePropType;
  imageUrl?: string;
  backgroundColor?: string;
  className?: string;
}

export const OnboardingSlide = ({
  title,
  description,
  image,
  imageUrl,
  backgroundColor,
  className,
}: OnboardingSlideProps) => (
  <VStack
    className={`flex-1 items-center justify-center px-6 ${className || ''}`}
    style={{ backgroundColor }}
  >
    <Center className='w-full flex-1'>
      {(image || imageUrl) && (
        <Image
          source={image || { uri: imageUrl }}
          alt={title}
          className='mb-8 h-96 w-full'
          resizeMode='contain'
        />
      )}

      <VStack className='items-center gap-4'>
        <Text className='text-center text-3xl font-bold text-white'>
          {title}
        </Text>
        <Text className='px-4 text-center text-base text-white/80'>
          {description}
        </Text>
      </VStack>
    </Center>
  </VStack>
);
