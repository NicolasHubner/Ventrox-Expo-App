import React from 'react';

import { VStack, Text } from '@components';

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export const PageHeader = ({
  title,
  subtitle,
  align = 'center',
  className,
}: PageHeaderProps) => {
  const alignmentClass = {
    left: 'items-start text-left',
    center: 'items-center text-center',
    right: 'items-end text-right',
  }[align];

  return (
    <VStack className={`gap-2 ${alignmentClass} ${className || ''}`}>
      <Text className='text-3xl font-bold uppercase text-white'>{title}</Text>
      {subtitle && <Text className='text-base text-white/70'>{subtitle}</Text>}
    </VStack>
  );
};
