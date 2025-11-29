import React from 'react';

import type { TextProps } from 'react-native';

import { Text } from '@components';

export interface CaptionProps extends TextProps {
  children: React.ReactNode;
  variant?: 'default' | 'muted' | 'error' | 'success';
  className?: string;
}

const VARIANT_STYLES = {
  default: 'text-typography-600',
  muted: 'text-typography-400',
  error: 'text-error-500',
  success: 'text-success-500',
};

export const Caption = ({
  children,
  variant = 'default',
  className,
  ...props
}: CaptionProps) => (
  <Text
    className={`text-xs ${VARIANT_STYLES[variant]} ${className || ''}`}
    {...props}
  >
    {children}
  </Text>
);
