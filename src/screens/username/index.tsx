import { Alert, TextInput } from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';

import Logo from '@assets/images/logo.svg';
import { Box, Pressable, Text } from '@components';
import {
  SuggestedUsernamesQueryKey,
  useSuggestedUsernamesQuery,
} from '@src/hooks/user/useSuggestedUsernamesQuery';
import { useUpdateUsernameMutation } from '@src/hooks/user/useUpdateUsernameMutation';
import {
  TUpdateUsernameSchema,
  UpdateUsernameSchema,
} from '@src/schemas/user/username.schema';

import { ScreenCustom } from '../../components/Screen/Screen';

const UsernameScreen = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors, isValid, touchedFields },
  } = useForm<TUpdateUsernameSchema>({
    resolver: zodResolver(UpdateUsernameSchema),
    defaultValues: { username: '' },
    mode: 'onChange',
  });

  const { data: suggestedNames, isLoading } = useSuggestedUsernamesQuery();
  const updateUsernameMutation = useUpdateUsernameMutation();

  const namesToDisplay = suggestedNames?.suggestions || [];

  const handleRefreshSuggestions = () => {
    queryClient.invalidateQueries({ queryKey: SuggestedUsernamesQueryKey });
  };

  const handleSuggestedName = (name: string) => {
    setValue('username', name, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  const onSubmit = (data: TUpdateUsernameSchema) => {
    updateUsernameMutation.mutate(data, {
      onSuccess: () => {
        console.log('Username updated successfully:', data.username);
        router.push('/(container)/(app)/(public)/profile');
      },
      onError: error => {
        console.error('Failed to update username:', error);
        Alert.alert(
          'Update Failed',
          'Failed to update username. It may already be taken. Please try another one.'
        );
      },
    });
  };

  const isPending = updateUsernameMutation.isPending;
  const isButtonDisabled = isPending || !isValid;

  return (
    <ScreenCustom canGoBack screenGoBack='/(container)/(app)/(public)/verify'>
      <Box className='mb-10 flex-row items-center justify-center px-5'>
        <Logo style={{ width: 40, height: 40 }} />
      </Box>
      <Box className='w-full flex-1 px-5'>
        <Text className='mb-10 text-center text-4xl font-bold text-white'>
          WHAT IS{'\n'}YOUR NAME
        </Text>
        <Controller
          control={control}
          name='username'
          render={({ field: { onChange, onBlur, value } }) => (
            <Box className='mb-2 h-14 flex-row items-center rounded-xl bg-white/10'>
              <TextInput
                className='flex-1 px-4 text-base leading-[18] text-white'
                style={{ lineHeight: 18 }}
                placeholder='@Username...'
                placeholderTextColor='#666666'
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                autoCapitalize='none'
                autoCorrect={false}
                editable={!isPending}
              />
              <Pressable
                className='px-4 py-3'
                onPress={handleRefreshSuggestions}
                disabled={isLoading}
              >
                <Ionicons
                  name='refresh-outline'
                  size={24}
                  color={isLoading ? '#9CA3AF' : 'white'}
                />
              </Pressable>
            </Box>
          )}
        />
        {errors.username && touchedFields.username && (
          <Text className='mb-6 text-base text-red-500'>
            {errors.username.message}
          </Text>
        )}
        <Text className='mb-4 text-base text-white'>
          Need inspiration? Check out these names.
        </Text>
        <Box className='mb-6 flex-row flex-wrap gap-2'>
          {isLoading ? (
            <Text className='text-white/60'>Loading suggestions...</Text>
          ) : (
            namesToDisplay.map((name, index) => (
              <Pressable
                key={index}
                className='rounded-full bg-gray-800 px-4 py-2'
                onPress={() => handleSuggestedName(name)}
              >
                <Text className='text-base text-white'>{name}</Text>
              </Pressable>
            ))
          )}
        </Box>

        <Pressable
          className={`mb-10 mt-auto h-14 w-full items-center justify-center rounded-full ${
            !isButtonDisabled ? 'bg-white' : 'bg-white/10'
          }`}
          onPress={handleSubmit(onSubmit)}
          disabled={isButtonDisabled}
        >
          <Text
            className={`text-base font-semibold ${
              !isButtonDisabled ? 'text-black' : 'text-white'
            }`}
          >
            {isPending ? 'Saving...' : 'Save username'}
          </Text>
        </Pressable>
      </Box>
    </ScreenCustom>
  );
};

export default UsernameScreen;
