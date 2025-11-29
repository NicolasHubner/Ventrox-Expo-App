import { useState } from 'react';

import { useRouter } from 'expo-router';

import { Pressable } from '@/components/ui/pressable';
import { Box, HStack, Text, VStack } from '@components';
import {
  CategoriesIcon,
  CommoditiesIcon,
  CryptoIcon,
  SelectedIcon,
  StocksIcon,
  UnselectedIcon,
} from '@src/assets';
import { ButtonMatchmaking } from '@src/components/Button/buttom.matchmaking';
import { ScreenMatchMaking } from '@src/components/Screen/ScreenMatchMaking';
import { useMatchmakingStore, type CategoryType } from '@src/store';

type Category = {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<any>;
};

const categories: Category[] = [
  {
    id: 'crypto',
    title: 'CRYPTO',
    subtitle: 'Bitcoin, Ethereum, Altcoins',
    icon: CryptoIcon,
  },
  {
    id: 'stocks',
    title: 'STOCKS',
    subtitle: 'S&P 500, Tech, Healthcare',
    icon: StocksIcon,
  },
  {
    id: 'commodities',
    title: 'COMMODITIES',
    subtitle: 'Gold, Oil, Silver, Wheat',
    icon: CommoditiesIcon,
  },
];

export const MarketScreen = () => {
  const router = useRouter();
  const { category, setCategory } = useMatchmakingStore();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    category ?? null
  );

  const handleCategoryPress = (categoryId: string) => {
    if (selectedCategory === categoryId) {
      setSelectedCategory(null);
      setCategory(undefined);
    } else {
      setSelectedCategory(categoryId);
      setCategory(categoryId as CategoryType);
    }
  };

  return (
    <ScreenMatchMaking>
      {/* All Categories Card */}
      <Box className='mb-6'>
        <Box
          className='items-center justify-center rounded-3xl p-6'
          style={{
            minHeight: 140,
          }}
        >
          <CategoriesIcon width={68} height={68} />
          <Text className='mt-3 text-lg font-bold uppercase text-white opacity-70'>
            All Categories Available
          </Text>
        </Box>
      </Box>

      {/* Category Selection */}
      <VStack className='mb-8 gap-3'>
        {categories.map(categoryItem => {
          const IconComponent = categoryItem.icon;
          const isSelected = selectedCategory === categoryItem.id;

          return (
            <Pressable
              key={categoryItem.id}
              onPress={() => handleCategoryPress(categoryItem.id)}
            >
              <Box
                className='rounded-2xl border p-4'
                style={{
                  backgroundColor: isSelected
                    ? '#FFFFFF'
                    : 'rgba(255, 255, 255, 0.05)',
                  borderColor: isSelected
                    ? '#FFFFFF'
                    : 'rgba(255, 255, 255, 0.2)',
                }}
              >
                <HStack className='items-center justify-between'>
                  <HStack className='items-center gap-3'>
                    <IconComponent
                      size={24}
                      color={isSelected ? '#8B5CF6' : '#FFFFFF'}
                      strokeWidth={2}
                    />
                    <VStack>
                      <Text
                        className='text-xl font-bold'
                        style={{ color: isSelected ? '#000000' : '#FFFFFF' }}
                      >
                        {categoryItem.title}
                      </Text>
                      <Text
                        className='text-sm'
                        style={{ color: isSelected ? '#000000' : '#FFFFFF' }}
                      >
                        {categoryItem.subtitle}
                      </Text>
                    </VStack>
                  </HStack>
                  {isSelected ? (
                    <SelectedIcon width={32} height={32} />
                  ) : (
                    <UnselectedIcon width={32} height={32} />
                  )}
                </HStack>
              </Box>
            </Pressable>
          );
        })}
      </VStack>

      {/* Bottom Section */}
      <VStack className='flex-1 justify-end gap-4 pb-8'>
        <VStack className='items-center gap-1'>
          <Text className='text-lg font-semibold text-white'>
            Choose category
          </Text>
          <Text className='text-sm text-white opacity-70'>
            What do you know best?
          </Text>
        </VStack>

        {selectedCategory && (
          <ButtonMatchmaking
            onPress={() =>
              router.push('/(container)/(app)/(private)/(matchmaking)/duration')
            }
            title='Continue'
          />
        )}
      </VStack>
    </ScreenMatchMaking>
  );
};
