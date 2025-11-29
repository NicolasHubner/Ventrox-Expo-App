import { Ionicons } from '@expo/vector-icons';

import { Box, Pressable } from '@components';

import { STATUS_OPTIONS, TIME_OPTIONS, WAGER_OPTIONS } from '../constants';
import { FilterDropdown } from './FilterDropdown';

interface FilterBarProps {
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
  onClose: () => void;
}

export const FilterBar = ({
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
  onClose,
}: FilterBarProps) => {
  const handleTimeSelect = (option: string) => {
    const value =
      option === 'Last 7 days'
        ? '7d'
        : option === 'Last 3 days'
          ? '3d'
          : option;
    onTimeFilterChange(value);
  };

  return (
    <Box
      className='flex-row items-center gap-2'
      style={{ overflow: 'visible' }}
    >
      {/* Time Filter */}
      <FilterDropdown
        label='Last'
        value={selectedTimeFilter}
        options={TIME_OPTIONS}
        isOpen={showTimeDropdown}
        onToggle={onTimeDropdownToggle}
        onSelect={handleTimeSelect}
        zIndex={100}
      />

      {/* Status Filter */}
      <FilterDropdown
        label='Status'
        value={selectedStatusFilter}
        options={STATUS_OPTIONS}
        isOpen={showStatusDropdown}
        onToggle={onStatusDropdownToggle}
        onSelect={onStatusFilterChange}
        zIndex={90}
      />

      {/* Wager Filter */}
      <FilterDropdown
        label='Wager'
        value={selectedWagerFilter}
        options={WAGER_OPTIONS}
        isOpen={showWagerDropdown}
        onToggle={onWagerDropdownToggle}
        onSelect={onWagerFilterChange}
        zIndex={80}
      />

      <Pressable
        onPress={onClose}
        style={{ position: 'absolute', right: 0, top: 5 }}
      >
        <Ionicons name='close' size={24} color='#ffffff' />
      </Pressable>
    </Box>
  );
};
