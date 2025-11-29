import { Pressable } from 'react-native';

import { Flame } from 'lucide-react-native';

import { Box, HStack, Text, VStack } from '@components';

import type { Asset } from '../types';

interface AssetImpactProps {
  assets: Asset[];
}

const AssetCard = ({ asset }: { asset: Asset }) => (
  <Box
    className='rounded-2xl p-4'
    style={{ backgroundColor: 'rgba(30, 30, 30, 0.8)' }}
  >
    <HStack className='items-center justify-between'>
      <HStack className='flex-1 items-center gap-3'>
        <Box
          className='h-12 w-12 items-center justify-center rounded-full'
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
          }}
        >
          <Text className='text-2xl'>{asset.icon}</Text>
        </Box>
        <VStack className='flex-1'>
          <Text className='text-base font-semibold text-white'>
            {asset.name}
          </Text>
          <Text className='text-sm text-white opacity-60'>
            ${asset.price.toLocaleString()}
          </Text>
        </VStack>
      </HStack>

      <Pressable
        className='h-10 w-10 items-center justify-center rounded-full'
        style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
      >
        <Text className='text-white'>→</Text>
      </Pressable>
    </HStack>

    {asset.hasPerk && (
      <Box
        className='mt-3 rounded-lg px-3 py-2'
        style={{ backgroundColor: 'rgba(255, 107, 0, 0.15)' }}
      >
        <HStack className='items-center gap-2'>
          <Flame size={14} color='#FF6B00' fill='#FF6B00' />
          <Text className='text-xs font-medium' style={{ color: '#FF6B00' }}>
            Flame
          </Text>
        </HStack>
      </Box>
    )}

    <HStack className='mt-3 justify-between'>
      <VStack>
        <Text className='text-sm text-white opacity-60'>Original gain</Text>
        <Text className='text-base font-semibold text-white'>
          +{asset.originalGain}%
        </Text>
      </VStack>
      <VStack className='items-end'>
        <Text className='text-sm text-white opacity-60'>After perks</Text>
        <Text className='text-base font-semibold' style={{ color: '#22C55E' }}>
          +{asset.afterPerks}%
        </Text>
      </VStack>
    </HStack>
  </Box>
);

export const AssetImpact = ({ assets }: AssetImpactProps) => (
  <VStack className='mb-6 gap-3'>
    <Text className='text-base font-medium text-white opacity-80'>
      Asset impact
    </Text>
    {assets.map(asset => (
      <AssetCard key={asset.id} asset={asset} />
    ))}
  </VStack>
);
