import { Pressable, View } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Box, HStack, Text, VStack } from '@components';
import { WalletIcon } from '@src/assets';
import { useMarketStatus } from '@src/hooks/useMarketStatus';

export const MatchmakingHeader = ({
  leftText,
  rightText,
}: {
  leftText?: string;
  rightText?: string;
}) => {
  const router = useRouter();
  const marketStatus = useMarketStatus();

  return (
    <HStack className='-mx-3 items-center justify-between border-b border-white/30 px-3 pb-2'>
      <HStack className='items-center gap-3'>
        <Pressable onPress={() => router.back()}>
          <ChevronLeft size={24} color='#FFFFFF80' />
        </Pressable>
        {!leftText ? (
          <VStack>
            <HStack className='items-center gap-2'>
              <Text className='text-base font-semibold text-white opacity-50'>
                {marketStatus.isOpen ? 'Market open' : 'Market closed'}
              </Text>
              <Box
                className={`h-2 w-2 rounded-full ${
                  marketStatus.isOpen ? 'bg-background-green' : 'bg-white/30'
                }`}
              />
            </HStack>
          </VStack>
        ) : (
          <Text className='text-white opacity-50'>{leftText}</Text>
        )}
      </HStack>
      <HStack className='items-center gap-1'>
        <Text className='text-sm text-white opacity-50'>
          {rightText || marketStatus.timeUntil || 'Calculating...'}
        </Text>
        {rightText === 'Top up' && <WalletIcon width={16} height={16} />}
      </HStack>
    </HStack>
  );
};

export const ScreenMatchMaking = ({
  children,
  bottomPadding = true,
  leftText,
  rightText,
  isBlackBackground,
}: {
  children: React.ReactNode;
  bottomPadding?: boolean;
  leftText?: string;
  rightText?: string;
  isBlackBackground?: boolean;
}) => {
  const { bottom, top } = useSafeAreaInsets();
  return (
    <>
      {!isBlackBackground && (
        <>
          <LinearGradient
            colors={['#000000', '#6401FE', '#6401FE', '#6401FE']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={{
              flex: 1,
              paddingBottom: bottomPadding ? bottom : undefined,
              paddingHorizontal: 12,
            }}
          >
            <View style={{ paddingTop: top + 12 }}>
              <MatchmakingHeader leftText={leftText} rightText={rightText} />
            </View>
            {children}
          </LinearGradient>
        </>
      )}
      {isBlackBackground && (
        <>
          <LinearGradient
            colors={['#022222', '#000000', '#000000', '#000000', '#000000']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={{
              flex: 1,
              paddingBottom: bottomPadding ? bottom : undefined,
              paddingHorizontal: 12,
            }}
          >
            <View style={{ paddingTop: top + 12 }}>
              <MatchmakingHeader leftText={leftText} rightText={rightText} />
            </View>
            {children}
          </LinearGradient>
        </>
      )}
    </>
  );
};
