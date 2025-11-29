import React from 'react';

import type { TextInputProps } from 'react-native';

import { VStack, FormControl, Input, InputField, Text } from '@components';

export interface FormFieldWithLabelProps extends TextInputProps {
  label: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  className?: string;
}

export const FormFieldWithLabel = ({
  label,
  error,
  helperText,
  required = false,
  className,
  ...inputProps
}: FormFieldWithLabelProps) => (
  <VStack className={`gap-2 ${className || ''}`}>
    <FormControl isInvalid={!!error} isRequired={required}>
      <Text className='mb-1 text-sm font-medium text-typography-700'>
        {label}
        {required && <Text className='text-error-500'> *</Text>}
      </Text>

      <Input>
        <InputField {...inputProps} />
      </Input>

      {helperText && !error && (
        <Text className='mt-1 text-xs text-typography-500'>{helperText}</Text>
      )}

      {error && <Text className='mt-1 text-xs text-error-500'>{error}</Text>}
    </FormControl>
  </VStack>
);
