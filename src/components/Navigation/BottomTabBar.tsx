import React from 'react';

import { TouchableOpacity } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { HStack, Icon, Text, VStack } from '@components';

export interface TabItem {
  key: string;
  label: string;
  icon: React.ComponentType<any>;
  onPress: () => void;
}

export interface BottomTabBarProps {
  tabs: TabItem[];
  activeTab: string;
  className?: string;
}

export const BottomTabBar = ({
  tabs,
  activeTab,
  className,
}: BottomTabBarProps) => (
  <SafeAreaView
    edges={['bottom']}
    className={`border-t border-white/10 bg-background-900 ${className || ''}`}
  >
    <HStack className='items-center justify-around px-4 py-2'>
      {tabs.map(tab => {
        const isActive = tab.key === activeTab;

        return (
          <TouchableOpacity
            key={tab.key}
            onPress={tab.onPress}
            activeOpacity={0.6}
            style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              paddingVertical: 12,
            }}
          >
            <VStack className='items-center gap-0.5'>
              <Icon
                as={tab.icon}
                size='xl'
                className={isActive ? 'text-primary-500' : 'text-white/50'}
              />
              <Text
                className={`text-xs ${isActive ? 'font-semibold text-primary-500' : 'text-white/50'}`}
              >
                {tab.label}
              </Text>
            </VStack>
          </TouchableOpacity>
        );
      })}
    </HStack>
  </SafeAreaView>
);
