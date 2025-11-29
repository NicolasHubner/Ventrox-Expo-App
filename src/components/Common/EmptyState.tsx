import React from 'react';

import { Inbox } from 'lucide-react-native';

import { VStack, Center, Icon, Text, Button, ButtonText } from '@components';

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ComponentType<any>;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const EmptyState = ({
  title,
  description,
  icon = Inbox,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) => (
  <Center className={`flex-1 px-6 py-12 ${className || ''}`}>
    <VStack className='max-w-sm items-center gap-4'>
      <Icon
        as={icon}
        size='xl'
        className='text-white/30'
        style={{ width: 64, height: 64 }}
      />

      <VStack className='items-center gap-2'>
        <Text className='text-center text-xl font-semibold text-white'>
          {title}
        </Text>

        {description && (
          <Text className='text-center text-sm text-white/60'>
            {description}
          </Text>
        )}
      </VStack>

      {actionLabel && onAction && (
        <Button
          onPress={onAction}
          action='primary'
          variant='solid'
          size='md'
          className='mt-4'
        >
          <ButtonText>{actionLabel}</ButtonText>
        </Button>
      )}
    </VStack>
  </Center>
);
