import React from 'react';

import type { TextProps } from 'react-native';

import { Text } from '@components';

export interface BodyTextProps extends TextProps {
  size?: 'sm' | 'md' | 'lg';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  children: React.ReactNode;
  className?: string;
}

const SIZE_STYLES = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
};

const WEIGHT_STYLES = {
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
};

export const BodyText = ({
  size = 'md',
  weight = 'normal',
  children,
  className,
  ...props
}: BodyTextProps) => (
  <Text
    className={`${SIZE_STYLES[size]} ${WEIGHT_STYLES[weight]} ${className || ''}`}
    {...props}
  >
    {children}
  </Text>
);
