import { useEffect, useRef } from 'react';

import { Animated, Pressable, ScrollView } from 'react-native';

import { Send } from 'lucide-react-native';

import { Box, HStack, Text } from '@components';

import { MAX_CHAT_MESSAGE_LIMIT, QUICK_MESSAGES } from '../constants';

interface ChatInputProps {
  isExpanded: boolean;
  selectedMessage: string;
  remainingMessages: number;
  rivalName: string;
  onToggleExpand: () => void;
  onSelectMessage: (message: string) => void;
  onSend: () => void;
}

export const ChatInput = ({
  isExpanded,
  selectedMessage,
  remainingMessages,
  rivalName,
  onToggleExpand,
  onSelectMessage,
  onSend,
}: ChatInputProps) => {
  const slideAnim = useRef(new Animated.Value(0)).current;
  const canSendMessage = remainingMessages > 0;

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: isExpanded ? 1 : 0,
      useNativeDriver: false,
      tension: 50,
      friction: 8,
    }).start();
  }, [isExpanded, slideAnim]);

  return (
    <>
      {/* Quick Messages - Show when expanded */}
      {isExpanded && (
        <Animated.View
          style={{
            maxHeight: slideAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 365],
            }),
            opacity: slideAnim,
            overflow: 'hidden',
          }}
        >
          <Box className='mb-3'>
            <Text
              className='mb-3 text-sm font-medium'
              style={{
                color: canSendMessage ? '#FFF' : '#FF6B6B',
              }}
            >
              {canSendMessage
                ? `Select a quick check (${remainingMessages}/${MAX_CHAT_MESSAGE_LIMIT} left)`
                : `Message limit reached (0/${MAX_CHAT_MESSAGE_LIMIT})`}
            </Text>
            <ScrollView
              style={{ maxHeight: 300 }}
              showsVerticalScrollIndicator={false}
            >
              <Box className='flex-row flex-wrap gap-2 pb-2'>
                {QUICK_MESSAGES.map((message: string, index: number) => (
                  <Pressable
                    key={index}
                    onPress={() => canSendMessage && onSelectMessage(message)}
                    disabled={!canSendMessage}
                  >
                    <Box
                      className='px-3 py-3'
                      style={{
                        borderTopLeftRadius: 16,
                        borderTopRightRadius: 12,
                        borderBottomRightRadius: 4,
                        borderBottomLeftRadius: 16,
                        backgroundColor:
                          selectedMessage === message
                            ? '#6500FFCC'
                            : 'rgba(255, 255, 255, 0.20)',
                        opacity: canSendMessage ? 1 : 0.5,
                      }}
                    >
                      <Text className='text-sm font-medium text-white'>
                        {message}
                      </Text>
                    </Box>
                  </Pressable>
                ))}
              </Box>
            </ScrollView>
          </Box>
        </Animated.View>
      )}

      {/* Input Field */}
      <HStack className='items-center gap-3'>
        <Pressable className='flex-1' onPress={onToggleExpand}>
          <Box
            className='flex-row items-center rounded-2xl px-4 py-3'
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
          >
            <Text
              className='flex-1 text-base'
              style={{
                color: selectedMessage ? '#FFF' : '#FFFFFF80',
              }}
            >
              {selectedMessage || `Message @${rivalName}`}
            </Text>
          </Box>
        </Pressable>
        <Pressable
          className='h-12 w-12 items-center justify-center rounded-xl'
          style={{
            backgroundColor:
              selectedMessage && canSendMessage
                ? '#6500FFCC'
                : 'rgba(139, 92, 246, 0.3)',
          }}
          onPress={onSend}
          disabled={!selectedMessage || !canSendMessage}
        >
          <Send
            size={20}
            color={selectedMessage && canSendMessage ? '#FFF' : '#FFFFFF60'}
          />
        </Pressable>
      </HStack>
    </>
  );
};
