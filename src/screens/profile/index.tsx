import { useState } from 'react';

import { Alert, ScrollView } from 'react-native';

import { useRouter } from 'expo-router';

import { Logo } from '@assets';
import { Box, Pressable, Text } from '@components';
import {
  AVATAR_COMPONENTS,
  AVATAR_ID_MAP,
  AVATAR_NAMES,
} from '@src/constants/avatars';
import { useUpdateAvatarMutation } from '@src/hooks/user/useUpdateAvatarMutation';

import { ScreenCustom } from '../../components/Screen/Screen';

const ProfileImageScreen = () => {
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);
  const router = useRouter();
  const { mutate: updateAvatar, isPending } = useUpdateAvatarMutation();

  const handleSave = () => {
    if (!selectedAvatar) return;

    const avatarId =
      AVATAR_ID_MAP[selectedAvatar as keyof typeof AVATAR_ID_MAP];

    updateAvatar(
      { avatarId },
      {
        onSuccess: () => {
          router.push('/(container)/(app)/(public)/invite');
        },
        onError: error => {
          Alert.alert('Error', 'Failed to update avatar. Please try again.');
          console.error('Avatar update error:', error);
        },
      }
    );
  };

  return (
    <ScreenCustom canGoBack screenGoBack='/(container)/(app)/(public)/username'>
      <Box className='mb-10 flex-row items-center justify-center px-5'>
        <Logo style={{ width: 40, height: 40 }} />
      </Box>
      <Box className='w-full flex-1 px-5'>
        <Text className='mb-6 text-center text-4xl font-bold text-white'>
          YOUR{'\n'}PROFILE
        </Text>
        <Pressable className='mb-6 items-center' />
        <Text className='mb-6 text-center text-base text-white'>
          Choose an avatar
        </Text>
        <ScrollView
          contentContainerStyle={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            paddingBottom: 24,
          }}
          showsVerticalScrollIndicator={false}
        >
          {AVATAR_NAMES.map((avatar, index) => {
            const AvatarComponent =
              AVATAR_COMPONENTS[avatar as keyof typeof AVATAR_COMPONENTS];
            return (
              <Box key={index} className='mb-4 w-1/4 items-center'>
                <Pressable
                  className='rounded-full'
                  onPress={() => setSelectedAvatar(avatar)}
                >
                  <Box
                    className={`h-16 w-16 items-center justify-center overflow-hidden rounded-full border-2 bg-gray-800 ${
                      selectedAvatar === avatar
                        ? 'border-purple-600'
                        : 'border-transparent'
                    }`}
                  >
                    {AvatarComponent && (
                      <AvatarComponent
                        width={64}
                        height={64}
                        preserveAspectRatio='xMidYMid slice'
                      />
                    )}
                  </Box>
                </Pressable>
              </Box>
            );
          })}
        </ScrollView>
        <Pressable
          className={`mb-10 mt-auto h-14 w-full items-center justify-center rounded-full ${
            selectedAvatar && !isPending ? 'bg-white' : 'bg-white/10'
          }`}
          onPress={handleSave}
          disabled={!selectedAvatar || isPending}
        >
          <Text
            className={`text-base font-semibold ${
              selectedAvatar && !isPending ? 'text-black' : 'text-white'
            }`}
          >
            {isPending ? 'Saving...' : 'Save profile'}
          </Text>
        </Pressable>
      </Box>
    </ScreenCustom>
  );
};

export default ProfileImageScreen;
