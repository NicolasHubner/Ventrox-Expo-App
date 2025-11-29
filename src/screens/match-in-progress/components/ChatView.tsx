import { Platform } from 'react-native';

import { Box, HStack, Text, VStack } from '@components';
import { SpeechIcon } from '@src/assets';

import { AVATAR_MAP, MAX_CHAT_MESSAGE_LIMIT } from '../constants';
import type { ChatMessage } from '../types';

interface ChatViewProps {
  messages: ChatMessage[];
  remainingMessages: number;
}

export const ChatView = ({ messages, remainingMessages }: ChatViewProps) => {
  if (messages.length === 0) {
    return (
      <VStack className='flex-1 items-center justify-center py-20'>
        <SpeechIcon width={98} height={98} />
        <Text className='font-[24px] font-medium text-white'>
          SO QUIET HERE...
        </Text>
        <Text className='mt-6 text-center text-sm font-medium text-[#FFFFFF7F]'>
          Send a quick message{'\n'}to spice up your match!
        </Text>
        <Text className='mt-2 text-sm font-medium text-[#FFFFFF7F]'>
          {remainingMessages}/{MAX_CHAT_MESSAGE_LIMIT}
        </Text>
      </VStack>
    );
  }

  return (
    <VStack className='flex-1 gap-4 py-4'>
      {messages.map((message, index) => {
        const AvatarComponent =
          AVATAR_MAP[message.avatar as keyof typeof AVATAR_MAP];
        return (
          <HStack key={index} className='items-start gap-3'>
            {/* Avatar */}
            <Box
              className='h-12 w-12 items-center justify-center overflow-hidden rounded-full'
              style={{ backgroundColor: '#8B5CF6' }}
            >
              {AvatarComponent && <AvatarComponent width={48} height={48} />}
            </Box>
            {/* Message Bubble */}
            <Box
              className='px-3 py-3'
              style={{
                borderTopLeftRadius: 16,
                borderTopRightRadius: 16,
                borderBottomRightRadius: 16,
                borderBottomLeftRadius: 4,
                backgroundColor: 'rgba(255, 255, 255, 0.30)',
                ...(Platform.OS === 'web' &&
                  ({
                    backdropFilter: 'blur(10px)',
                  } as any)),
              }}
            >
              <Text className='text-base text-white'>{message.text}</Text>
            </Box>
          </HStack>
        );
      })}
    </VStack>
  );
};
