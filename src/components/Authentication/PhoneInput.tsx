import React, { useState } from 'react';

import {
  Select,
  SelectTrigger,
  SelectInput,
  SelectPortal,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicatorWrapper,
  SelectDragIndicator,
  SelectItem,
} from '@/components/ui/select';
import { HStack, VStack, Text, Input, InputField } from '@components';

export interface PhoneInputProps {
  value?: string;
  onChangeText?: (phone: string) => void;
  onChangeCountry?: (countryCode: string) => void;
  label?: string;
  placeholder?: string;
  defaultCountryCode?: string;
  error?: string;
  className?: string;
}

const COUNTRY_CODES = [
  { label: '+1', value: '+1' },
  { label: '+44', value: '+44' },
  { label: '+52', value: '+52' },
  { label: '+34', value: '+34' },
  { label: '+33', value: '+33' },
  { label: '+49', value: '+49' },
  { label: '+39', value: '+39' },
  { label: '+81', value: '+81' },
  { label: '+86', value: '+86' },
  { label: '+91', value: '+91' },
];

export const PhoneInput = ({
  value,
  onChangeText,
  onChangeCountry,
  label = 'Phone number',
  placeholder = 'Enter phone number',
  defaultCountryCode = '+1',
  error,
  className,
}: PhoneInputProps) => {
  const [countryCode, setCountryCode] = useState(defaultCountryCode);

  const handleCountryChange = (code: string) => {
    setCountryCode(code);
    onChangeCountry?.(code);
  };

  return (
    <VStack className={`gap-2 ${className || ''}`}>
      {label && (
        <Text className='text-sm font-medium text-typography-700'>{label}</Text>
      )}
      <HStack className='gap-2'>
        <Select onValueChange={handleCountryChange} className='w-24'>
          <SelectTrigger variant='outline' size='md'>
            <SelectInput placeholder={countryCode} value={countryCode} />
          </SelectTrigger>
          <SelectPortal>
            <SelectBackdrop />
            <SelectContent>
              <SelectDragIndicatorWrapper>
                <SelectDragIndicator />
              </SelectDragIndicatorWrapper>
              {COUNTRY_CODES.map(country => (
                <SelectItem
                  key={country.value}
                  label={country.label}
                  value={country.value}
                />
              ))}
            </SelectContent>
          </SelectPortal>
        </Select>
        <Input className='flex-1'>
          <InputField
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            keyboardType='phone-pad'
          />
        </Input>
      </HStack>
      {error && <Text className='text-xs text-error-500'>{error}</Text>}
    </VStack>
  );
};
