import React from 'react';

import { Button, ButtonText } from '@components';

type ButtonCustomProps = Omit<
  React.ComponentProps<typeof Button>,
  'variant' | 'action'
> & {
  onPress: () => void;
  title: string;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  padding?: string; // Allow custom padding classes
};

export const ButtonCustom = ({
  onPress,
  title,
  variant = 'primary',
  size = 'lg',
  fullWidth = true,
  padding,
  ...rest
}: ButtonCustomProps) => {
  const sizeClassMap: Record<NonNullable<ButtonCustomProps['size']>, string> = {
    sm: 'min-h-[40px] px-4',
    md: 'min-h-[48px] px-5',
    lg: 'min-h-[56px] px-6',
  };

  const sizeClass = sizeClassMap[size] ?? sizeClassMap.lg;
  const widthClass = fullWidth ? 'w-full' : 'w-[90%]';
  const paddingClass = padding ?? '';

  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-white border-0';
      case 'secondary':
        return 'bg-transparent border border-white';
      default:
        return 'bg-white border-0';
    }
  };
  return (
    <Button
      variant='solid'
      className={`${getVariantStyles()} ${sizeClass} ${widthClass} ${paddingClass} flex-row items-center justify-center rounded-full shadow-hard-2 active:scale-95`}
      onPress={onPress}
      {...rest}
    >
      <ButtonText className='text-center text-sm leading-tight text-black'>
        {title}
      </ButtonText>
    </Button>
  );
};
