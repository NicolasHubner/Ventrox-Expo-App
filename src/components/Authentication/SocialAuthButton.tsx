import React from 'react';

import { Button, ButtonText, ButtonIcon } from '@components';

export interface SocialAuthButtonProps {
  provider: 'apple' | 'google' | 'facebook' | 'twitter';
  onPress: () => void;
  text?: string;
  icon?: React.ComponentType<any>;
  variant?: 'solid' | 'outline' | 'link';
  className?: string;
}

const PROVIDER_CONFIG = {
  apple: {
    text: 'Continue with Apple',
    backgroundColor: 'bg-black',
    textColor: 'text-white',
  },
  google: {
    text: 'Continue with Google',
    backgroundColor: 'bg-white',
    textColor: 'text-gray-900',
  },
  facebook: {
    text: 'Continue with Facebook',
    backgroundColor: 'bg-blue-600',
    textColor: 'text-white',
  },
  twitter: {
    text: 'Continue with Twitter',
    backgroundColor: 'bg-sky-500',
    textColor: 'text-white',
  },
};

export const SocialAuthButton = ({
  provider,
  onPress,
  text,
  icon,
  variant = 'solid',
  className,
}: SocialAuthButtonProps) => {
  const config = PROVIDER_CONFIG[provider];
  const buttonText = text || config.text;

  return (
    <Button
      onPress={onPress}
      variant={variant}
      size='lg'
      className={`w-full ${variant === 'solid' ? config.backgroundColor : ''} ${className || ''}`}
    >
      {icon && <ButtonIcon as={icon} />}
      <ButtonText className={variant === 'solid' ? config.textColor : ''}>
        {buttonText}
      </ButtonText>
    </Button>
  );
};
