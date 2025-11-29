import { useState } from 'react';

import { Modal, Pressable, ScrollView, TouchableOpacity } from 'react-native';

import { useRouter } from 'expo-router';
import {
  ChevronRight,
  Search,
  TrendingDown,
  TrendingUp,
  X,
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

import { Input, InputField, InputIcon, InputSlot } from '@/components/ui/input';
import { Box, HStack, Text, VStack } from '@components';

import { ScreenMatchMaking } from '../../components/Screen/ScreenMatchMaking';

interface Asset {
  id: string;
  name: string;
  symbol: string;
  price: number;
  percentChange: number;
  icon: string;
  logo: string;
}

// Mock asset data
const mockAssets: Asset[] = [
  {
    id: '1',
    name: 'Starbucks',
    symbol: 'SBUX',
    price: 64845.74,
    percentChange: 3.0,
    icon: '☕',
    logo: '☕',
  },
  {
    id: '2',
    name: 'Tesla',
    symbol: 'TSLA',
    price: 256.4,
    percentChange: 3.85,
    icon: '🚗',
    logo: '🚗',
  },
  {
    id: '3',
    name: 'HP',
    symbol: 'HPQ',
    price: 34.78,
    percentChange: -0.45,
    icon: '💻',
    logo: '💻',
  },
  {
    id: '4',
    name: 'Pinterest',
    symbol: 'PINS',
    price: 3012,
    percentChange: 2.1,
    icon: '📌',
    logo: '📌',
  },
  {
    id: '5',
    name: 'Apple',
    symbol: 'AAPL',
    price: 212.56,
    percentChange: 0.65,
    icon: '🍎',
    logo: '🍎',
  },
  {
    id: '6',
    name: 'Netflix',
    symbol: 'NFLX',
    price: 645.8,
    percentChange: -1.75,
    icon: '🎬',
    logo: '🎬',
  },
];

const AssetLobbyScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAssets, setSelectedAssets] = useState<Asset[]>([]);
  const [chartModalVisible, setChartModalVisible] = useState(false);
  const [selectedChartSymbol, setSelectedChartSymbol] = useState('');
  const [selectedChartAsset, setSelectedChartAsset] = useState<Asset | null>(
    null
  );
  const router = useRouter();
  const { top, bottom } = useSafeAreaInsets();

  const MAX_SELECTIONS = 3;

  const filteredAssets = mockAssets.filter(
    asset =>
      asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAssetToggle = (asset: Asset) => {
    const isSelected = selectedAssets.find(a => a.id === asset.id);

    if (isSelected) {
      setSelectedAssets(selectedAssets.filter(a => a.id !== asset.id));
    } else {
      if (selectedAssets.length < MAX_SELECTIONS) {
        setSelectedAssets([...selectedAssets, asset]);
      }
    }
  };

  const handleAssetPress = (asset: Asset) => {
    setSelectedChartSymbol(asset.symbol);
    setSelectedChartAsset(asset);
    setChartModalVisible(true);
  };

  const handleContinue = () => {
    // Navigate to match in progress
    router.push('/(container)/(app)/(private)/(matchmaking)/splash-wage');
  };

  const isAssetSelected = (assetId: string) =>
    selectedAssets.some(a => a.id === assetId);

  return (
    <>
      <ScreenMatchMaking
        leftText='Back'
        rightText='Pick assets'
        isBlackBackground
      >
        <VStack className='flex-1 gap-4 py-4'>
          {/* Search Bar */}
          <Box className='px-2'>
            <Input
              variant='outline'
              size='lg'
              className='rounded-xl border-white/20 bg-white/5'
            >
              <InputSlot className='pl-3'>
                <InputIcon as={Search} className='text-white/60' />
              </InputSlot>
              <InputField
                placeholder='Search Assets'
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholderTextColor='rgba(255, 255, 255, 0.4)'
                className='text-white'
              />
            </Input>
          </Box>

          {/* Asset List */}
          <ScrollView
            className='flex-1 px-2'
            showsVerticalScrollIndicator={false}
          >
            <VStack className='gap-2 pb-4'>
              {filteredAssets.map(asset => {
                const isSelected = isAssetSelected(asset.id);
                const isPositive = asset.percentChange >= 0;

                return (
                  <Pressable
                    key={asset.id}
                    onPress={() => handleAssetToggle(asset)}
                  >
                    <Box
                      className='rounded-2xl border p-4'
                      style={{
                        backgroundColor: isSelected
                          ? 'rgba(139, 92, 246, 0.2)'
                          : 'rgba(30, 30, 30, 0.8)',
                        borderColor: isSelected
                          ? 'rgba(139, 92, 246, 0.6)'
                          : 'rgba(255, 255, 255, 0.1)',
                      }}
                    >
                      <HStack className='items-center justify-between'>
                        {/* Left: Logo + Info */}
                        <HStack className='flex-1 items-center gap-3'>
                          {/* Asset Logo */}
                          <Box
                            className='h-12 w-12 items-center justify-center rounded-full'
                            style={{
                              backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            }}
                          >
                            <Text className='text-2xl'>{asset.logo}</Text>
                          </Box>

                          {/* Asset Info */}
                          <VStack className='flex-1'>
                            <Text className='text-base font-semibold text-white'>
                              {asset.name}
                            </Text>
                            <Text className='text-sm text-white opacity-60'>
                              {asset.symbol}
                            </Text>
                          </VStack>
                        </HStack>

                        {/* Right: Price + Change */}
                        <HStack className='items-center gap-3'>
                          <VStack className='items-end'>
                            <Text className='text-base font-semibold text-white'>
                              ${asset.price.toLocaleString()}
                            </Text>
                            <HStack className='items-center gap-1'>
                              {isPositive ? (
                                <TrendingUp size={12} color='#22C55E' />
                              ) : (
                                <TrendingDown size={12} color='#EF4444' />
                              )}
                              <Text
                                className='text-sm font-medium'
                                style={{
                                  color: isPositive ? '#22C55E' : '#EF4444',
                                }}
                              >
                                {isPositive ? '+' : ''}
                                {asset.percentChange.toFixed(2)}%
                              </Text>
                            </HStack>
                          </VStack>

                          {/* Chart Button */}
                          <TouchableOpacity
                            onPress={e => {
                              e.stopPropagation();
                              handleAssetPress(asset);
                            }}
                            activeOpacity={0.6}
                            className='h-10 w-10 items-center justify-center'
                          >
                            <ChevronRight
                              size={20}
                              color='rgba(255, 255, 255, 0.6)'
                            />
                          </TouchableOpacity>
                        </HStack>
                      </HStack>
                    </Box>
                  </Pressable>
                );
              })}
            </VStack>
          </ScrollView>

          {/* Bottom Section: Selected Assets + Continue Button */}
          <VStack className='gap-4 border-t border-white/10 px-2 pt-4'>
            {/* Selection Info */}
            <HStack className='items-center justify-between'>
              <Text className='text-base font-medium text-white'>
                Select {MAX_SELECTIONS} assets
              </Text>
              <Text className='text-sm text-white opacity-60'>
                {selectedAssets.length}/{MAX_SELECTIONS} selected
              </Text>
            </HStack>

            {/* Selected Assets Chips */}
            <HStack className='gap-3'>
              {Array.from({ length: MAX_SELECTIONS }).map((_, index) => {
                const asset = selectedAssets[index];
                return (
                  <Box
                    key={index}
                    className='h-14 w-14 items-center justify-center rounded-full'
                    style={{
                      backgroundColor: asset
                        ? 'rgba(139, 92, 246, 0.3)'
                        : 'rgba(60, 60, 60, 0.5)',
                    }}
                  >
                    {asset ? (
                      <Box className='relative h-full w-full items-center justify-center'>
                        <Text className='text-2xl'>{asset.logo}</Text>
                        <Pressable
                          onPress={() => handleAssetToggle(asset)}
                          className='absolute -right-1 -top-1 h-5 w-5 items-center justify-center rounded-full'
                          style={{ backgroundColor: '#8B5CF6' }}
                        >
                          <X size={12} color='white' />
                        </Pressable>
                      </Box>
                    ) : (
                      <Text className='text-2xl opacity-30'>+</Text>
                    )}
                  </Box>
                );
              })}

              {/* Continue Button Arrow */}
              {selectedAssets.length === MAX_SELECTIONS && (
                <Pressable
                  onPress={handleContinue}
                  className='h-14 w-14 items-center justify-center rounded-full'
                  style={{ backgroundColor: '#8B5CF6' }}
                >
                  <ChevronRight size={24} color='white' />
                </Pressable>
              )}
            </HStack>
          </VStack>
        </VStack>
      </ScreenMatchMaking>

      {/* TradingView Chart Modal */}
      <Modal
        visible={chartModalVisible}
        animationType='slide'
        presentationStyle='pageSheet'
        onRequestClose={() => setChartModalVisible(false)}
      >
        <Box
          className='flex-1 bg-black'
          style={{ paddingTop: top, paddingBottom: bottom }}
        >
          {/* Modal Header */}
          <VStack>
            <HStack className='items-center justify-between px-5 py-4'>
              <HStack className='flex-1 items-center gap-3'>
                {selectedChartAsset && (
                  <>
                    <Box
                      className='h-10 w-10 items-center justify-center rounded-full'
                      style={{ backgroundColor: 'rgba(139, 92, 246, 0.2)' }}
                    >
                      <Text className='text-xl'>{selectedChartAsset.logo}</Text>
                    </Box>
                    <VStack>
                      <Text className='text-lg font-bold text-white'>
                        {selectedChartAsset.name}
                      </Text>
                      <Text className='text-sm text-white opacity-60'>
                        {selectedChartAsset.symbol}
                      </Text>
                    </VStack>
                  </>
                )}
              </HStack>
              <TouchableOpacity
                onPress={() => setChartModalVisible(false)}
                activeOpacity={0.7}
                className='h-10 w-10 items-center justify-center rounded-full'
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
              >
                <X size={20} color='white' />
              </TouchableOpacity>
            </HStack>
            <Box className='h-px bg-white opacity-10' />
          </VStack>

          {/* TradingView WebView */}
          <Box className='flex-1 p-4'>
            {selectedChartSymbol && (
              <WebView
                source={{
                  html: `
                    <!DOCTYPE html>
                    <html style="height: 100%; margin: 0; padding: 0;">
                      <head>
                        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
                        <style>
                          * { margin: 0; padding: 0; box-sizing: border-box; }
                          html, body { height: 100%; width: 100%; overflow: hidden; background: #000; }
                          .tradingview-widget-container { height: 100%; width: 100%; }
                          #tradingview_widget { height: 100%; width: 100%; }
                        </style>
                      </head>
                      <body>
                        <div class="tradingview-widget-container">
                          <div id="tradingview_widget"></div>
                        </div>
                        <script type="text/javascript" src="https://s3.tradingview.com/tv.js"></script>
                        <script type="text/javascript">
                          new TradingView.widget({
                            "width": "100%",
                            "height": "100%",
                            "symbol": "NASDAQ:${selectedChartSymbol}",
                            "interval": "D",
                            "timezone": "Etc/UTC",
                            "theme": "dark",
                            "style": "1",
                            "locale": "en",
                            "toolbar_bg": "#000000",
                            "enable_publishing": false,
                            "hide_top_toolbar": false,
                            "hide_legend": false,
                            "hide_side_toolbar": false,
                            "save_image": false,
                            "container_id": "tradingview_widget",
                            "backgroundColor": "#000000",
                            "gridColor": "rgba(255, 255, 255, 0.06)",
                            "allow_symbol_change": false,
                            "studies": [],
                            "time_frames": [
                              { "text": "1h", "resolution": "60" },
                              { "text": "4h", "resolution": "240" },
                              { "text": "12h", "resolution": "720" },
                              { "text": "1d", "resolution": "D" },
                              { "text": "3d", "resolution": "3D" },
                              { "text": "1w", "resolution": "W" },
                              { "text": "1m", "resolution": "M" }
                            ],
                            "disabled_features": [
                              "header_symbol_search",
                              "symbol_search_hot_key",
                              "header_compare",
                              "volume_force_overlay",
                              "create_volume_indicator_by_default"
                            ],
                            "enabled_features": [
                              "hide_left_toolbar_by_default"
                            ]
                          });
                        </script>
                      </body>
                    </html>
                  `,
                }}
                style={{ flex: 1, backgroundColor: '#000' }}
                scrollEnabled={false}
              />
            )}
          </Box>
        </Box>
      </Modal>
    </>
  );
};

export default AssetLobbyScreen;
