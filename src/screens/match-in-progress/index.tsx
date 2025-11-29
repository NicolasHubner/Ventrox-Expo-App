import { useState } from 'react';

import { ScrollView } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Box } from '@components';

import type { Asset, ChatMessage, Perk, Player, TabType } from './components';
import {
  AssetImpact,
  ChatInput,
  ChatView,
  Header,
  RivalPerks,
  ScoreHeader,
  TabBar,
  VSSection,
} from './components';
import { MAX_CHAT_MESSAGE_LIMIT } from './constants';

const MatchInProgressScreen = () => {
  const { top, bottom } = useSafeAreaInsets();
  const router = useRouter();

  // State
  const [activeTab, setActiveTab] = useState<TabType>('game-progress');
  const [isChatExpanded, setIsChatExpanded] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  // Calculate user's message count and remaining
  const userMessageCount = messages.filter(m => m.sender === 'user').length;
  const remainingMessages = MAX_CHAT_MESSAGE_LIMIT - userMessageCount;
  const canSendMessage = remainingMessages > 0;

  // Mock data
  const matchDuration = '3h 24m';
  const wagerAmount = '$10';
  const isWinning = true;

  const currentPlayer: Player = {
    id: '1',
    name: 'Ashwin',
    avatar: 'A1',
    performance: 6.42,
    perksActive: 1,
    perksTotal: 3,
  };

  const rivalPlayer: Player = {
    id: '2',
    name: 'CyberNinja',
    avatar: 'A1',
    performance: 4.89,
    perksActive: 1,
    perksTotal: 3,
  };

  const rivalPerks: Perk[] = [
    { id: '1', name: 'Flame', icon: '🔥', unlocked: true },
    { id: '2', name: 'Unknown', icon: '💎', unlocked: false },
    { id: '3', name: 'Unknown', icon: '💎', unlocked: false },
  ];

  const assets: Asset[] = [
    {
      id: '1',
      name: 'Apple',
      symbol: 'AAPL',
      price: 252.29,
      originalGain: 12.4,
      afterPerks: 1.24,
      icon: '🍎',
      hasPerk: true,
    },
    {
      id: '2',
      name: 'Bitcoin',
      symbol: 'BTC',
      price: 122546.45,
      originalGain: 12.4,
      afterPerks: 1.24,
      icon: '₿',
      hasPerk: true,
    },
    {
      id: '3',
      name: 'Tesla',
      symbol: 'TSLA',
      price: 439.31,
      originalGain: 12.4,
      afterPerks: 1.24,
      icon: '🚗',
      hasPerk: true,
    },
  ];

  // Handlers
  const handleSendMessage = () => {
    if (selectedMessage && canSendMessage) {
      setMessages(prev => [
        ...prev,
        {
          text: selectedMessage,
          sender: 'user',
          avatar: currentPlayer.avatar,
        },
      ]);
      setIsChatExpanded(false);
      setSelectedMessage('');
    }
  };

  return (
    <LinearGradient
      colors={['#022222', '#000000', '#000000', '#000000']}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{ flex: 1 }}
    >
      <Box className='flex-1' style={{ paddingTop: top + 12 }}>
        {/* Header */}
        <Header
          onBack={() =>
            router.navigate('/(container)/(app)/(private)/(tabs)/matches')
          }
          matchDuration={matchDuration}
        />

        {/* Score Header */}
        <ScoreHeader currentPlayer={currentPlayer} rivalPlayer={rivalPlayer} />

        {/* VS Section */}
        <VSSection
          currentPlayer={currentPlayer}
          rivalPlayer={rivalPlayer}
          wagerAmount={wagerAmount}
          isWinning={isWinning}
        />

        {/* Tabs */}
        <TabBar activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Main Content */}
        <ScrollView className='flex-1 px-6'>
          {activeTab === 'chat' ? (
            <ChatView
              messages={messages}
              remainingMessages={remainingMessages}
            />
          ) : (
            <>
              <RivalPerks rivalPlayer={rivalPlayer} perks={rivalPerks} />
              <AssetImpact assets={assets} />
            </>
          )}
        </ScrollView>

        {/* Chat Input - Only show when chat tab is active */}
        {activeTab === 'chat' && (
          <Box
            className='border-t border-white/10 bg-black/50 px-4 pt-3'
            style={{ paddingBottom: Math.max(16, bottom) }}
          >
            <ChatInput
              isExpanded={isChatExpanded}
              selectedMessage={selectedMessage}
              remainingMessages={remainingMessages}
              rivalName={rivalPlayer.name}
              onToggleExpand={() => setIsChatExpanded(!isChatExpanded)}
              onSelectMessage={setSelectedMessage}
              onSend={handleSendMessage}
            />
          </Box>
        )}
      </Box>
    </LinearGradient>
  );
};

export default MatchInProgressScreen;
