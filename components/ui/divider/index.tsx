'use client';
import React from 'react';

import { Platform, View } from 'react-native';

import type { VariantProps } from '@gluestack-ui/utils/nativewind-utils';
import { tva } from '@gluestack-ui/utils/nativewind-utils';

const dividerStyle = tva({
  base: 'bg-background-200',
  variants: {
    orientation: {
      vertical: 'h-full w-px',
      horizontal: 'h-px w-full',
    },
  },
});

type IUIDividerProps = React.ComponentPropsWithoutRef<typeof View> &
  VariantProps<typeof dividerStyle>;

const Divider = React.forwardRef<
  React.ComponentRef<typeof View>,
  IUIDividerProps
>(({ className, orientation = 'horizontal', ...props }, ref) => (
  <View
    ref={ref}
    {...props}
    aria-orientation={orientation}
    role={Platform.OS === 'web' ? 'separator' : undefined}
    className={dividerStyle({
      orientation,
      class: className,
    })}
  />
));

Divider.displayName = 'Divider';

export { Divider };
