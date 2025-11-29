import { View } from 'react-native';

import { BlurView } from 'expo-blur';
import { Tabs, useRouter } from 'expo-router';

import { PlusIcon } from '../../../../../src/assets';
import {
  LogoIcon,
  MagicIcon,
  MatchesIcon,
  SettingsIcon,
} from '../../../../../src/assets/icons';

const TabsLayout = () => {
  const router = useRouter();

  return (
    <Tabs
      screenListeners={{
        tabPress: e => {
          if (e.target?.includes('wage')) {
            e.preventDefault();
            router.push('/(container)/(app)/(private)/(matchmaking)/start');
          }
        },
      }}
      screenOptions={{
        headerShown: false,
        tabBarStyle: [
          {
            borderTopWidth: 0,
            height: 90,
            paddingBottom: 10,
            paddingTop: 10,
            paddingHorizontal: 4,
            shadowOpacity: 0.3,
            shadowRadius: 20,
            backgroundColor: 'transparent',
            marginBottom: 12,
          },
        ],
        tabBarActiveTintColor: '#FFFFFF',
        tabBarInactiveTintColor: '#FFFFFF99',
        tabBarIconStyle: {
          marginBottom: 0,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: 4,
        },
        tabBarItemStyle: {
          paddingVertical: 6,
        },
        tabBarBackground: () => (
          <BlurView
            intensity={40}
            tint='dark'
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
            }}
            className='flex-1 overflow-hidden'
          />
        ),
      }}
    >
      <Tabs.Screen
        name='index'
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <View
              className={`items-center justify-center ${focused ? 'scale-110' : 'scale-100'}`}
            >
              <LogoIcon color={color} size={32} opacity={focused ? 1 : 0.6} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name='matches'
        options={{
          title: 'Matches',
          tabBarIcon: ({ color, size, focused }) => (
            <View
              className={`items-center justify-center ${focused ? 'scale-110' : 'scale-100'}`}
            >
              <MatchesIcon
                color={color}
                size={size}
                opacity={focused ? 1 : 0.6}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name='wage'
        options={{
          title: 'New match',
          tabBarIcon: ({ focused }) => (
            <View
              className={`h-8 w-16 items-center justify-center rounded-full border border-white/10 bg-white/20 px-5 py-1 ${focused ? 'scale-105' : 'scale-100'} `}
            >
              <PlusIcon />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name='perks'
        options={{
          title: 'Perks',
          tabBarIcon: ({ color, size, focused }) => (
            <View
              className={`items-center justify-center ${focused ? 'scale-110' : 'scale-100'}`}
            >
              <MagicIcon
                color={color}
                size={size}
                opacity={focused ? 1 : 0.6}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name='settings'
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, size, focused }) => (
            <View
              className={`items-center justify-center ${focused ? 'scale-110' : 'scale-100'}`}
            >
              <SettingsIcon
                color={color}
                size={size}
                opacity={focused ? 1 : 0.6}
              />
            </View>
          ),
        }}
      />
      {/* Hide unused tabs */}
      <Tabs.Screen
        name='friends'
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name='watchlist'
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
