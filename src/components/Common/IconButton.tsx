import React from 'react';

import { Pressable, Icon } from '@components';

export interface IconButtonProps {
  icon: React.ComponentType<any>;
  onPress: () => void;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'solid' | 'outline' | 'ghost';
  color?: string;
  backgroundColor?: string;
  rounded?: boolean;
  disabled?: boolean;
  className?: string;
}

const SIZE_CONFIG = {
  sm: { container: 'w-8 h-8', icon: 'sm' },
  md: { container: 'w-10 h-10', icon: 'md' },
  lg: { container: 'w-12 h-12', icon: 'lg' },
  xl: { container: 'w-16 h-16', icon: 'xl' },
};

export const IconButton = ({
  icon,
  onPress,
  size = 'md',
  variant = 'solid',
  color = 'text-white',
  backgroundColor = 'bg-primary-500',
  rounded = true,
  disabled = false,
  className,
}: IconButtonProps) => {
  const sizeConfig = SIZE_CONFIG[size];

  const variantStyles = {
    solid: `${backgroundColor} data-[hover=true]:opacity-80 data-[active=true]:opacity-70`,
    outline: `border-2 border-current ${color} data-[hover=true]:bg-white/10`,
    ghost: `${color} data-[hover=true]:bg-white/10`,
  }[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={` ${sizeConfig.container} ${rounded ? 'rounded-full' : 'rounded-lg'} ${variantStyles} items-center justify-center ${disabled ? 'opacity-40' : ''} ${className || ''} `}
    >
      <Icon
        as={icon}
        size={sizeConfig.icon as any}
        className={variant === 'solid' ? color : ''}
      />
    </Pressable>
  );
};
