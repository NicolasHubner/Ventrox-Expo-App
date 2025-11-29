import React from 'react';

import { Text as RNText } from 'react-native';

import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';

import { textStyle } from './styles';

type AllowedSize =
  | '2xs'
  | 'xs'
  | 'sm'
  | 'md'
  | 'lg'
  | 'xl'
  | '2xl'
  | '3xl'
  | '4xl'
  | '5xl'
  | '6xl';
type AllowedWeight = 'light' | 'normal' | 'medium' | 'bold';

type ITextProps = React.ComponentProps<typeof RNText> &
  VariantProps<typeof textStyle> & {
    size?: AllowedSize;
    weight?: AllowedWeight;
  };

const Text = React.forwardRef<React.ComponentRef<typeof RNText>, ITextProps>(
  (
    {
      className,
      isTruncated,
      bold,
      underline,
      strikeThrough,
      size = 'md',
      sub,
      italic,
      highlight,
      weight,
      ...props
    },
    ref
  ) => (
    <RNText
      className={textStyle({
        isTruncated: isTruncated as boolean,
        bold: bold as boolean,
        underline: underline as boolean,
        strikeThrough: strikeThrough as boolean,
        size: size as AllowedSize,
        sub: sub as boolean,
        italic: italic as boolean,
        highlight: highlight as boolean,
        weight: weight as AllowedWeight,
        class: className,
      })}
      {...props}
      ref={ref}
    />
  )
);

Text.displayName = 'Text';

export { Text };
