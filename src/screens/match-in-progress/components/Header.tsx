import { Pressable } from 'react-native';

import { ChevronLeft } from 'lucide-react-native';

import { HStack, Text } from '@components';

interface HeaderProps {
  onBack: () => void;
  matchDuration: string;
}

export const Header = ({ onBack, matchDuration }: HeaderProps) => (
  <HStack className='items-center justify-between border-b border-white/10 px-4 pb-4'>
    <Pressable onPress={onBack}>
      <HStack className='items-center gap-2'>
        <ChevronLeft size={24} color='#FFFFFF80' />
        <Text className='text-base text-white opacity-50'>Close</Text>
      </HStack>
    </Pressable>
    <Text className='text-base text-white opacity-50'>
      Match duration: {matchDuration}
    </Text>
  </HStack>
);
