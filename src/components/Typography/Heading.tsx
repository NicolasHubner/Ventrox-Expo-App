import React from 'react';

import type { TextProps } from 'react-native';

import { Text } from '@components';

export interface HeadingProps extends TextProps {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  children: React.ReactNode;
  className?: string;
}

const HEADING_STYLES = {
  1: 'text-4xl font-bold',
  2: 'text-3xl font-bold',
  3: 'text-2xl font-bold',
  4: 'text-xl font-semibold',
  5: 'text-lg font-semibold',
  6: 'text-base font-semibold',
};

export const Heading = ({
  level = 1,
  children,
  className,
  ...props
}: HeadingProps) => (
  <Text className={`${HEADING_STYLES[level]} ${className || ''}`} {...props}>
    {children}
  </Text>
);
