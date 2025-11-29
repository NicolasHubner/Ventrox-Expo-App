import React from 'react';

import { HStack, Box } from '@components';

export interface StepIndicatorProps {
  steps: number;
  currentStep: number;
  activeColor?: string;
  inactiveColor?: string;
  size?: number;
  className?: string;
}

export const StepIndicator = ({
  steps,
  currentStep,
  activeColor = 'bg-primary-500',
  inactiveColor = 'bg-white/30',
  size = 8,
  className,
}: StepIndicatorProps) => (
  <HStack className={`items-center justify-center gap-2 ${className || ''}`}>
    {Array.from({ length: steps }).map((_, index) => (
      <Box
        key={index}
        className={`rounded-full ${index === currentStep ? activeColor : inactiveColor}`}
        style={{
          width: index === currentStep ? size * 1.5 : size,
          height: size,
        }}
      />
    ))}
  </HStack>
);
