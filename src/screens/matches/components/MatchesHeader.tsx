import { useEffect, useRef } from 'react';

import { Animated, Easing } from 'react-native';

import { FilterIcon } from '@assets';
import { Box, Pressable, Text } from '@components';

import { FilterBar } from './FilterBar';

interface MatchesHeaderProps {
  filtersVisible: boolean;
  setFiltersVisible: (visible: boolean) => void;
  selectedTimeFilter: string;
  selectedStatusFilter: string;
  selectedWagerFilter: string;
  showTimeDropdown: boolean;
  showStatusDropdown: boolean;
  showWagerDropdown: boolean;
  onTimeFilterChange: (value: string) => void;
  onStatusFilterChange: (value: string) => void;
  onWagerFilterChange: (value: string) => void;
  onTimeDropdownToggle: () => void;
  onStatusDropdownToggle: () => void;
  onWagerDropdownToggle: () => void;
}

export const MatchesHeader = ({
  filtersVisible,
  setFiltersVisible,
  selectedTimeFilter,
  selectedStatusFilter,
  selectedWagerFilter,
  showTimeDropdown,
  showStatusDropdown,
  showWagerDropdown,
  onTimeFilterChange,
  onStatusFilterChange,
  onWagerFilterChange,
  onTimeDropdownToggle,
  onStatusDropdownToggle,
  onWagerDropdownToggle,
}: MatchesHeaderProps) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(-20)).current;

  useEffect(() => {
    if (filtersVisible) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: -20,
          duration: 300,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [filtersVisible]);

  return (
    <Box
      className='mb-6 w-full'
      style={{ zIndex: 200, overflow: 'visible', position: 'relative' }}
    >
      {!filtersVisible ? (
        <Animated.View
          style={{
            opacity: filtersVisible ? 0 : 1,
            transform: [{ translateY: filtersVisible ? -20 : 0 }],
            overflow: 'visible',
          }}
        >
          <Box className='flex-row items-center justify-between'>
            <Text className='text-4xl font-bold text-white'>MATCHES</Text>
            <Pressable onPress={() => setFiltersVisible(true)}>
              <FilterIcon width={24} height={24} />
            </Pressable>
          </Box>
        </Animated.View>
      ) : (
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
            overflow: 'visible',
          }}
        >
          <FilterBar
            selectedTimeFilter={selectedTimeFilter}
            selectedStatusFilter={selectedStatusFilter}
            selectedWagerFilter={selectedWagerFilter}
            showTimeDropdown={showTimeDropdown}
            showStatusDropdown={showStatusDropdown}
            showWagerDropdown={showWagerDropdown}
            onTimeFilterChange={onTimeFilterChange}
            onStatusFilterChange={onStatusFilterChange}
            onWagerFilterChange={onWagerFilterChange}
            onTimeDropdownToggle={onTimeDropdownToggle}
            onStatusDropdownToggle={onStatusDropdownToggle}
            onWagerDropdownToggle={onWagerDropdownToggle}
            onClose={() => setFiltersVisible(false)}
          />
        </Animated.View>
      )}
    </Box>
  );
};
