import React from 'react';

import type { ImageSourcePropType } from 'react-native';

import { Card, VStack, Image, Text, Icon, Pressable } from '@components';

export interface TourCardProps {
  title: string;
  description: string;
  image?: ImageSourcePropType;
  imageUrl?: string;
  icon?: React.ComponentType<any>;
  backgroundColor?: string;
  width?: number;
  onPress?: () => void;
  className?: string;
}

export const TourCard = ({
  title,
  description,
  image,
  imageUrl,
  icon,
  backgroundColor,
  width = 280,
  onPress,
  className,
}: TourCardProps) => {
  const content = (
    <VStack className='items-center gap-4'>
      {(image || imageUrl) && (
        <Image
          source={image || { uri: imageUrl }}
          alt={title}
          className='h-24 w-24 rounded-full'
          resizeMode='cover'
        />
      )}

      {icon && <Icon as={icon} size='xl' className='text-primary-500' />}

      <VStack className='items-center gap-2'>
        <Text className='text-center text-xl font-bold text-white'>
          {title}
        </Text>
        <Text className='text-center text-sm text-white/70'>{description}</Text>
      </VStack>
    </VStack>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress}>
        <Card
          className={`p-6 ${className || ''}`}
          style={{ width, backgroundColor }}
        >
          {content}
        </Card>
      </Pressable>
    );
  }

  return (
    <Card
      className={`p-6 ${className || ''}`}
      style={{ width, backgroundColor }}
    >
      {content}
    </Card>
  );
};
