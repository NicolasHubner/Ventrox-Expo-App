import React from 'react';

import type { ImageSourcePropType } from 'react-native';

import {
  Card,
  VStack,
  HStack,
  Image,
  Text,
  Button,
  ButtonText,
  Icon,
  Pressable,
} from '@components';

export interface EarnCardProps {
  title: string;
  description: string;
  amount?: string;
  image?: ImageSourcePropType;
  imageUrl?: string;
  icon?: React.ComponentType<any>;
  buttonText?: string;
  onPress?: () => void;
  variant?: 'horizontal' | 'vertical';
  className?: string;
}

export const EarnCard = ({
  title,
  description,
  amount,
  image,
  imageUrl,
  icon,
  buttonText = 'Start',
  onPress,
  variant = 'vertical',
  className,
}: EarnCardProps) => {
  const ContentLayout = variant === 'horizontal' ? HStack : VStack;
  const cardContent = (
    <Card className={`p-4 ${className || ''}`}>
      <ContentLayout
        className={`gap-4 ${variant === 'horizontal' ? 'items-center' : ''}`}
      >
        {/* Image or Icon */}
        {(image || imageUrl) && (
          <Image
            source={image || { uri: imageUrl }}
            alt={title}
            className={
              variant === 'horizontal'
                ? 'h-20 w-20 rounded-lg'
                : 'h-40 w-full rounded-lg'
            }
            resizeMode='cover'
          />
        )}

        {icon && !image && !imageUrl && (
          <Icon as={icon} size='xl' className='text-primary-500' />
        )}

        {/* Content */}
        <VStack className='flex-1 gap-2'>
          <HStack className='items-start justify-between'>
            <Text className='flex-1 text-lg font-bold text-white'>{title}</Text>
            {amount && (
              <Text className='text-xl font-bold text-success-500'>
                {amount}
              </Text>
            )}
          </HStack>

          <Text className='text-sm text-white/70'>{description}</Text>

          {buttonText && (
            <Button
              size='sm'
              action='primary'
              variant='solid'
              onPress={onPress}
              className='mt-2'
            >
              <ButtonText>{buttonText}</ButtonText>
            </Button>
          )}
        </VStack>
      </ContentLayout>
    </Card>
  );

  if (onPress) {
    return <Pressable onPress={onPress}>{cardContent}</Pressable>;
  }

  return cardContent;
};
