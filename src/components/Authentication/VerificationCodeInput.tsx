import React, { useRef, useState } from 'react';

import type {
  TextInput,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from 'react-native';

import { HStack, Input, InputField } from '@components';

export interface VerificationCodeInputProps {
  length?: number;
  onComplete?: (code: string) => void;
  onChangeCode?: (code: string) => void;
  className?: string;
}

export const VerificationCodeInput = ({
  length = 6,
  onComplete,
  onChangeCode,
  className,
}: VerificationCodeInputProps) => {
  const [code, setCode] = useState<string[]>(Array(length).fill(''));
  const inputRefs = useRef<(TextInput | null)[]>([]);

  const handleChange = (inputValue: string, index: number) => {
    let textValue = inputValue;

    // Only allow single digit
    if (textValue.length > 1) {
      textValue = textValue.slice(-1);
    }

    // Only allow numbers
    if (textValue && !/^\d+$/.test(textValue)) {
      return;
    }

    const newCode = [...code];
    newCode[index] = textValue;
    setCode(newCode);

    // Call onChange callback
    const codeString = newCode.join('');
    onChangeCode?.(codeString);

    // Auto-focus next input
    if (textValue && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Call onComplete when all digits are entered
    if (codeString.length === length) {
      onComplete?.(codeString);
    }
  };

  const handleKeyPress = (
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number
  ) => {
    // Handle backspace - focus previous input
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <HStack className={`gap-2 ${className || ''}`}>
      {Array.from({ length }).map((_, index) => (
        <Input key={index} className='flex-1'>
          <InputField
            ref={ref => {
              inputRefs.current[index] = ref as TextInput | null;
              return;
            }}
            value={code[index]}
            onChangeText={text => handleChange(text, index)}
            onKeyPress={e => handleKeyPress(e, index)}
            keyboardType='number-pad'
            maxLength={1}
            className='text-center text-2xl font-bold'
            selectTextOnFocus
          />
        </Input>
      ))}
    </HStack>
  );
};
