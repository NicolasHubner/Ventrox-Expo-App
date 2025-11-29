import React from 'react';

import type { ImageSourcePropType } from 'react-native';

import { Box, Image, Text, VStack } from '@components';

export interface ClubBannerProps {
  title: string;
  subtitle?: string;
  backgroundImage?: ImageSourcePropType;
  backgroundImageUrl?: string;
  backgroundColor?: string;
  height?: number;
  overlay?: boolean;
  overlayOpacity?: number;
  className?: string;
}

export const ClubBanner = ({
  title,
  subtitle,
  backgroundImage,
  backgroundImageUrl,
  backgroundColor = '#1a1a2e',
  height = 200,
  overlay = true,
  overlayOpacity = 0.5,
  className,
}: ClubBannerProps) => (
  <Box
    className={`relative w-full overflow-hidden ${className || ''}`}
    style={{ height }}
  >
    {/* Background Image */}
    {(backgroundImage || backgroundImageUrl) && (
      <Image
        source={backgroundImage || { uri: backgroundImageUrl }}
        alt={title}
        className='absolute inset-0 h-full w-full'
        resizeMode='cover'
      />
    )}

    {/* Overlay */}
    {overlay && (
      <Box
        className='absolute inset-0'
        style={{ backgroundColor: `rgba(0, 0, 0, ${overlayOpacity})` }}
      />
    )}

    {/* Content */}
    <VStack
      className='relative z-10 flex-1 items-center justify-center px-6'
      style={{
        backgroundColor:
          !backgroundImage && !backgroundImageUrl
            ? backgroundColor
            : 'transparent',
      }}
    >
      <Text className='text-center text-4xl font-bold uppercase tracking-wider text-white'>
        {title}
      </Text>
      {subtitle && (
        <Text className='mt-2 text-center text-lg text-white/80'>
          {subtitle}
        </Text>
      )}
    </VStack>
  </Box>
);
