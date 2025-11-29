import { useMemo, useState } from 'react';

import { ScrollView } from 'react-native';

import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';

import {
  Box,
  CheckIcon,
  ChevronDownIcon,
  ClockIcon,
  LightningIcon,
  Pressable,
  Text,
} from '@components';
import { Avatar1 } from '@src/assets';

type NotificationType = 'all' | 'game' | 'sent' | 'received';

type Notification = {
  id: string;
  type: 'invite' | 'perk' | 'game';
  status?: 'active' | 'expired';
  username: string;
  message: string;
  actionText: string;
  timestamp: string;
  expiresIn?: string;
  isRead?: boolean;
};

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    type: 'invite',
    status: 'active',
    username: 'Ashwin',
    message:
      'send you a invite to play a crypto match for $5.00, with a 2 hour duration',
    actionText: 'View the challenge',
    timestamp: '5m ago',
    expiresIn: '10m',
    isRead: false,
  },
  {
    id: '2',
    type: 'perk',
    username: 'Malcom',
    message:
      'just whooped your ass, he activated the Thief perk and you must act now to win',
    actionText: 'View game',
    timestamp: '5m ago',
    isRead: false,
  },
  {
    id: '3',
    type: 'invite',
    status: 'active',
    username: 'Ashwin',
    message:
      'send you a invite to play a crypto match for $5.00, with a 2 hour duration',
    actionText: 'View the challenge',
    timestamp: '5m ago',
    isRead: false,
  },
  {
    id: '4',
    type: 'invite',
    status: 'active',
    username: 'Ashwin',
    message:
      'send you a invite to play a crypto match for $5.00, with a 2 hour duration',
    actionText: 'View the challenge',
    timestamp: '5m ago',
    isRead: true,
  },
];

const NotificationsManagerScreen = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<NotificationType>('all');

  //TODO: Update dependency array once BE is hooked up
  const tabs = useMemo(
    () => [
      { key: 'all' as const, label: 'All', count: 17 },
      { key: 'game' as const, label: 'Game', count: 4 },
      { key: 'sent' as const, label: 'Sent', count: 1 },
      { key: 'received' as const, label: 'Received', count: 12 },
    ],
    []
  );

  const handleBack = () => {
    router.back();
  };

  const handleMarkAsRead = () => {
    // TODO: Implement mark as read functionality
    console.log('Mark as read');
  };

  const renderStatusBadge = (notification: Notification) => {
    if (notification.type === 'invite' && notification.status === 'active') {
      return (
        <Box className='mb-3 flex-row items-center justify-between'>
          <Box className='flex-row items-center gap-2'>
            <Box className='flex-row items-center gap-1 rounded-full border border-white/10 px-3 py-1.5'>
              <LightningIcon width={16} height={16} />
              <Text className='text-sm text-white'>Active invite</Text>
            </Box>
            {notification.expiresIn && (
              <Box className='flex-row items-center gap-1 rounded-full border border-white/10 px-3 py-1.5'>
                <ClockIcon width={16} height={16} />
                <Text className='text-sm text-white'>
                  Expires: {notification.expiresIn}
                </Text>
              </Box>
            )}
          </Box>
          <Box className='flex-row items-center gap-2'>
            {!notification.isRead && (
              <Box
                className='h-2 w-2 rounded-full'
                style={{
                  backgroundColor: '#6500FF',
                }}
              />
            )}
            <Text className='text-sm text-gray-500'>
              {notification.timestamp}
            </Text>
          </Box>
        </Box>
      );
    }

    if (notification.type === 'perk') {
      return (
        <Box className='mb-3 flex-row items-center justify-between'>
          <Box className='flex-row items-center gap-1 rounded-full border border-white/10 px-3 py-1.5'>
            <Text className='text-sm text-white'>Perk activated</Text>
          </Box>
          <Box className='flex-row items-center gap-2'>
            {!notification.isRead && (
              <Box
                className='h-2 w-2 rounded-full'
                style={{
                  backgroundColor: '#6500FF',
                }}
              />
            )}
            <Text className='text-sm text-gray-500'>
              {notification.timestamp}
            </Text>
          </Box>
        </Box>
      );
    }

    return (
      <Box className='mb-3 flex-row items-center justify-between'>
        <Box />
        <Box className='flex-row items-center gap-2'>
          {!notification.isRead && (
            <Box
              className='h-2 w-2 rounded-full'
              style={{
                backgroundColor: '#6500FF',
              }}
            />
          )}
          <Text className='text-sm text-gray-500'>
            {notification.timestamp}
          </Text>
        </Box>
      </Box>
    );
  };

  const handleNotificationAction = (notification: Notification) => {
    if (notification.type === 'invite') {
      // Navigate to challenge detail screen
      router.push(`/(container)/(app)/(private)/challenge/${notification.id}`);
    } else {
      // Handle other notification types
      console.log('Handle notification action:', notification.type);
    }
  };

  const renderNotification = (notification: Notification) => (
    <Box key={notification.id} className='mb-6'>
      <Box className='px-5'>
        {renderStatusBadge(notification)}
        <Box className='flex-row items-start gap-3'>
          <Avatar1 width={64} height={64} />
          <Box className='flex-1'>
            <Text className='mb-1 text-base text-white'>
              <Text className='font-semibold text-white'>
                {notification.username}
              </Text>{' '}
              <Text className='text-gray-400'>{notification.message}</Text>
            </Text>
            <Pressable onPress={() => handleNotificationAction(notification)}>
              <Text className='text-base text-white underline'>
                {notification.actionText}
              </Text>
            </Pressable>
          </Box>
        </Box>
      </Box>

      <Box
        className='mt-6'
        style={{
          borderBottomWidth: 1,
          borderBottomColor: 'rgba(255, 255, 255, 0.10)',
        }}
      />
    </Box>
  );

  return (
    <Box className='flex-1 bg-black'>
      {/* Header */}
      <Box className='pb-4 pt-14'>
        <Box className='mb-6 flex-row items-center justify-center px-5'>
          <Pressable
            onPress={handleBack}
            className='absolute left-5 h-8 w-8 items-center justify-center rounded-full bg-white/10'
          >
            <ChevronLeft color='white' size={24} />
          </Pressable>
          <Text className='text-2xl font-semibold text-white'>
            Notifications
          </Text>
        </Box>

        {/* Tabs */}
        <Box
          className='mb-6 pb-4'
          style={{
            borderBottomWidth: 1,
            borderBottomColor: 'rgba(255, 255, 255, 0.10)',
          }}
        >
          <Box className='flex-row gap-4 px-5'>
            {tabs.map(tab => (
              <Pressable
                key={tab.key}
                onPress={() => setActiveTab(tab.key)}
                className='pb-2'
                style={{
                  borderBottomWidth: activeTab === tab.key ? 2 : 0,
                  borderBottomColor:
                    activeTab === tab.key ? 'white' : 'transparent',
                }}
              >
                <Text
                  className={
                    activeTab === tab.key
                      ? 'text-base font-semibold text-white'
                      : 'text-base text-gray-500'
                  }
                >
                  {tab.label} ({tab.count})
                </Text>
              </Pressable>
            ))}
          </Box>
        </Box>

        {/* Controls */}
        <Box
          className='pb-4'
          style={{
            borderBottomWidth: 1,
            borderBottomColor: 'rgba(255, 255, 255, 0.10)',
          }}
        >
          <Box className='flex-row items-center justify-between px-5'>
            <Pressable className='flex-row items-center gap-2 font-medium'>
              <Text className='text-base font-medium text-gray-500'>
                Sort by:{' '}
              </Text>
              <Text className='text-base font-medium text-gray-500'>
                Newest
              </Text>
              <ChevronDownIcon width={16} height={16} />
            </Pressable>

            <Pressable
              onPress={handleMarkAsRead}
              className='flex-row items-center gap-2 rounded-full bg-white/10 px-4 py-2'
            >
              <CheckIcon width={16} height={16} />
              <Text className='text-sm text-white'>Mark as read</Text>
            </Pressable>
          </Box>
        </Box>
      </Box>

      {/* Notifications List */}
      <ScrollView className='flex-1 pt-6'>
        {MOCK_NOTIFICATIONS.map(notification =>
          renderNotification(notification)
        )}
      </ScrollView>
    </Box>
  );
};

export default NotificationsManagerScreen;
