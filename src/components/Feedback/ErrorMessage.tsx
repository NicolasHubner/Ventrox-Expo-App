import React from 'react';

import { AlertCircle, X } from 'lucide-react-native';

import { HStack, Box, Icon, Text, Pressable } from '@components';

export interface ErrorMessageProps {
  message: string;
  icon?: React.ComponentType<any>;
  onClose?: () => void;
  variant?: 'inline' | 'banner';
  className?: string;
}

export const ErrorMessage = ({
  message,
  icon = AlertCircle,
  onClose,
  variant = 'inline',
  className,
}: ErrorMessageProps) => {
  const isBanner = variant === 'banner';

  return (
    <Box
      className={` ${isBanner ? 'rounded-lg border border-error-500/30 bg-error-500/10 p-4' : ''} ${className || ''} `}
    >
      <HStack className='items-start gap-2'>
        <Icon as={icon} size='sm' className='mt-0.5 text-error-500' />

        <Text className='flex-1 text-sm text-error-500'>{message}</Text>

        {onClose && (
          <Pressable onPress={onClose} className='ml-2'>
            <Icon as={X} size='sm' className='text-error-500' />
          </Pressable>
        )}
      </HStack>
    </Box>
  );
};
