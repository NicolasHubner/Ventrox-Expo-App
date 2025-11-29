import { useEffect, useRef, useState } from 'react';

import { Alert, TextInput } from 'react-native';

import { zodResolver } from '@hookform/resolvers/zod';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import Logo from '@assets/images/logo.svg';
import { Box, Pressable, Text } from '@components';
import { useSendOtpMutation } from '@src/hooks/auth/useSendOtpMutation';
import { useVerifyOtpMutation } from '@src/hooks/auth/useVerifyOtpMutation';
import { TwilioOtpCodeSchema } from '@src/schemas/auth/verify.schema';

import { ScreenCustom } from '../../components/Screen/Screen';

const verifyFormSchema = z.object({
  code: TwilioOtpCodeSchema,
});

type TVerifyFormSchema = z.infer<typeof verifyFormSchema>;

const VerificationScreen = () => {
  const params = useLocalSearchParams<{ phone: string }>();
  const phoneNumber = params.phone;

  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const router = useRouter();

  const {
    handleSubmit,
    setValue,
    formState: { errors: _errors },
  } = useForm<TVerifyFormSchema>({
    resolver: zodResolver(verifyFormSchema),
    defaultValues: { code: '' },
    mode: 'onChange',
  });

  const verifyOtpMutation = useVerifyOtpMutation();
  const sendOtpMutation = useSendOtpMutation();

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const onSubmit = (data: TVerifyFormSchema) => {
    verifyOtpMutation.mutate(
      {
        phoneNumber,
        code: data.code,
      },
      {
        onSuccess: response => {
          console.log('OTP Verification Success:', response);

          router.push('/(container)/(app)/(public)/username');
        },
        onError: error => {
          console.error('OTP Verification Error:', error);
          Alert.alert(
            'Verification Failed',
            'The code you entered is incorrect or has expired. Please try again.'
          );
        },
      }
    );
  };

  const handleCodeChange = (text: string, index: number) => {
    // Only allow numeric characters (0-9)
    if (text && !/^\d$/.test(text)) {
      return;
    }

    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);
    const fullCode = newCode.join('');
    setValue('code', fullCode, { shouldValidate: true });

    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    if (text && index === 5) {
      const completeCode = newCode.join('');
      setValue('code', completeCode, { shouldValidate: true });
      setTimeout(() => {
        handleSubmit(onSubmit)();
      }, 100);
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResendCode = () => {
    sendOtpMutation.mutate(
      { phoneNumber },
      {
        onSuccess: () => {
          Alert.alert('Code Sent', 'A new verification code has been sent.');
          setTimeLeft(300);
          setCode(['', '', '', '', '', '']);
          setValue('code', '', { shouldValidate: false });
          inputRefs.current[0]?.focus();
        },
        onError: error => {
          console.error('Resend OTP Error:', error);
          Alert.alert(
            'Failed to Resend',
            'Unable to send a new code. Please try again.'
          );
        },
      }
    );
  };

  const isPending = verifyOtpMutation.isPending || sendOtpMutation.isPending;

  return (
    <ScreenCustom
      canGoBack
      screenGoBack='/(container)/(app)/(public)/create-account'
    >
      <Box className='mb-10 flex-row items-center justify-center px-5'>
        <Logo style={{ width: 40, height: 40 }} />
      </Box>
      <Box className='flex-1 items-center px-5'>
        <Text className='mb-4 text-center text-xl font-bold text-white'>
          ENTER AUTHENTICATION CODE{'\n'}FROM OUR TEXT
        </Text>
        <Text className='mb-10 text-center text-base text-gray-500'>
          A code was sent to {phoneNumber}
        </Text>
        <Box className='mb-6 flex-row justify-center gap-2'>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => {
                inputRefs.current[index] = ref;
              }}
              className={`h-12 w-12 rounded-lg border text-center text-2xl text-white ${
                isPending
                  ? 'border-white/5 bg-white/5'
                  : 'border-white/10 bg-white/10'
              }`}
              value={digit}
              onChangeText={text => handleCodeChange(text, index)}
              onKeyPress={e => handleKeyPress(e, index)}
              keyboardType='number-pad'
              maxLength={1}
              selectTextOnFocus
              editable={!isPending}
            />
          ))}
        </Box>
        {isPending && (
          <Text className='mb-4 text-center text-base text-white'>
            {verifyOtpMutation.isPending
              ? 'Verifying code...'
              : 'Sending new code...'}
          </Text>
        )}
        <Text className='mb-4 text-base text-white'>
          Code expires in {formatTime(timeLeft)}
        </Text>
        <Pressable
          onPress={handleResendCode}
          disabled={isPending || timeLeft === 0}
        >
          <Text
            className={`text-base underline ${
              isPending || timeLeft === 0
                ? 'text-purple-600/50'
                : 'text-purple-600'
            }`}
          >
            {sendOtpMutation.isPending ? 'Sending...' : 'Re-send code'}
          </Text>
        </Pressable>
      </Box>
    </ScreenCustom>
  );
};

export default VerificationScreen;
