import { Pressable } from 'react-native';

import { Box, HStack, Text } from '@components';

import type { TabType } from '../types';

interface TabBarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

interface TabProps {
  label: string;
  isActive: boolean;
  onPress: () => void;
}

const Tab = ({ label, isActive, onPress }: TabProps) => (
  <Pressable onPress={onPress}>
    <Box
      className='flex-row items-center justify-center pb-2'
      style={{
        borderBottomWidth: isActive ? 2 : 0,
        borderBottomColor: '#FFF',
      }}
    >
      <Text
        className='text-base font-medium'
        style={{
          color: isActive ? '#FFF' : '#FFFFFF80',
        }}
      >
        {label}
      </Text>
    </Box>
  </Pressable>
);

export const TabBar = ({ activeTab, onTabChange }: TabBarProps) => (
  <HStack className='mt-4 gap-6 px-6 pb-1'>
    <Tab
      label='Game progress'
      isActive={activeTab === 'game-progress'}
      onPress={() => onTabChange('game-progress')}
    />
    <Tab
      label='Perks'
      isActive={activeTab === 'perks'}
      onPress={() => onTabChange('perks')}
    />
    <Tab
      label='In game chat'
      isActive={activeTab === 'chat'}
      onPress={() => onTabChange('chat')}
    />
  </HStack>
);
