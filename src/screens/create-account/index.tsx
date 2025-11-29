import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';

import { InputField } from '@/components/ui/input';
import Logo from '@assets/images/logo.svg';
import { Box, Input, Pressable, Text, VStack } from '@components';
import { useSendOtpMutation } from '@src/hooks/auth/useSendOtpMutation';
import { phoneSchema, TPhoneSchema } from '@src/schemas/auth/otp.schema';

import { ScreenCustom } from '../../components/Screen/Screen';

const CreateAccountScreen = () => {
  const router = useRouter();

  const {
    control,
    handleSubmit,
    formState: { errors, isValid, touchedFields },
    watch,
  } = useForm<TPhoneSchema>({
    resolver: zodResolver(phoneSchema),
    defaultValues: { phoneNumber: '' },
    mode: 'onChange',
  });

  const sendOtpMutation = useSendOtpMutation();

  const phoneNumber = watch('phoneNumber');
  const cleanedNumber = phoneNumber.replace(/[\s()-.]/g, '');
  const isValidLength =
    cleanedNumber.length >= 10 && cleanedNumber.length <= 11;

  const onSubmit = (data: TPhoneSchema) => {
    const finalPhoneNumber = data.phoneNumber.startsWith('1')
      ? `+${data.phoneNumber}`
      : `+1${data.phoneNumber}`;

    sendOtpMutation.mutate(
      { phoneNumber: finalPhoneNumber },
      {
        onSuccess: () => {
          router.push({
            pathname: '/(container)/(app)/(public)/verify',
            params: { phone: finalPhoneNumber },
          });
        },
        onError: error => {
          console.error('OTP Send Error:', error);
          alert('Failed to send OTP. Please check the number and try again.');
        },
      }
    );
  };

  const isPending = sendOtpMutation.isPending;
  const isButtonDisabled = isPending || !isValid || !isValidLength;

  return (
    <ScreenCustom canGoBack>
      <VStack className='mb-10 w-full flex-row items-center justify-center px-5'>
        <Box className='h-10 w-10'>
          <Logo style={{ width: 40, height: 40 }} />
        </Box>
      </VStack>
      <VStack className='w-full flex-1 px-5'>
        <Text className='mb-10 text-center text-3xl font-bold text-white'>
          LET&apos;S GET{'\n'}STARTED
        </Text>
        <Box className='mb-2 h-14 flex-row items-center rounded-xl border border-outline-transparent-white'>
          <Box className='flex-row items-center border-r border-outline-transparent-white px-4'>
            <Text className='text-base text-white'>+1</Text>
          </Box>
          <Controller
            control={control}
            name='phoneNumber'
            render={({ field: { onChange, onBlur, value } }) => (
              <Input className='w-full flex-1 border-0'>
                <InputField
                  className='w-full flex-1 px-4 text-white'
                  onBlur={onBlur}
                  onChangeText={text => {
                    const numericValue = text.replace(/[^0-9]/g, '');
                    onChange(numericValue);
                  }}
                  value={value}
                  keyboardType='phone-pad'
                  autoComplete='tel'
                  placeholder='Enter phone number'
                  placeholderTextColor='#FFFFFF'
                  maxLength={11}
                />
              </Input>
            )}
          />
        </Box>

        {errors.phoneNumber && touchedFields.phoneNumber && (
          <Text className='mb-4 pl-4 text-sm text-red-400'>
            {errors.phoneNumber.message}
          </Text>
        )}

        <Pressable
          className={`mt-5 h-14 items-center justify-center rounded-3xl ${
            isButtonDisabled ? 'bg-white/10' : 'bg-white'
          }`}
          onPress={handleSubmit(onSubmit)}
          disabled={isButtonDisabled}
        >
          <Text
            className={`text-base font-semibold ${
              isButtonDisabled ? 'text-white' : 'text-black'
            }`}
          >
            {isPending ? 'Sending OTP...' : 'Continue'}
          </Text>
        </Pressable>
      </VStack>
      <Text className='px-10 pb-10 text-center text-xs leading-relaxed text-gray-500'>
        By creating an account, you agree to our{' '}
        <Text className='text-xs text-gray-500 underline'>
          Terms of service
        </Text>{' '}
        and{' '}
        <Text className='text-xs text-gray-500 underline'>Privacy policy</Text>.
        You also acknowledge that you have reviewed our{' '}
        <Text className='text-xs text-gray-500 underline'>
          Location restrictions
        </Text>
      </Text>
    </ScreenCustom>
  );
};

export default CreateAccountScreen;
