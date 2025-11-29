import { Box, Pressable, Text } from '@components';

interface FilterDropdownProps {
  label: string;
  value: string;
  options: string[];
  isOpen: boolean;
  onToggle: () => void;
  onSelect: (option: string) => void;
  zIndex: number;
}

export const FilterDropdown = ({
  label,
  value,
  options,
  isOpen,
  onToggle,
  onSelect,
  zIndex,
}: FilterDropdownProps) => (
  <Box className='relative' style={{ zIndex, elevation: zIndex }}>
    <Pressable
      className='h-[34px] w-[84px] flex-row items-center justify-center gap-2 rounded-2xl px-3 py-2'
      style={{
        backgroundColor: isOpen ? '#ffffff' : '#1a1a1a',
        zIndex,
        elevation: zIndex,
      }}
      onPress={onToggle}
    >
      <Text
        className='text-sm font-medium'
        style={{
          color: isOpen ? '#000000' : '#ffffff',
        }}
      >
        {label}
      </Text>
      {/* Vertical Divider */}
      <Box
        style={{
          width: 1,
          height: 16,
          backgroundColor: isOpen
            ? 'rgba(0, 3, 12, 0.15)'
            : 'rgba(255, 255, 255, 0.15)',
        }}
      />
      <Text
        className='text-xs'
        style={{
          color: isOpen ? '#000000' : '#C0C0C0',
        }}
      >
        {value}
      </Text>
    </Pressable>

    {isOpen && (
      <Box
        className='absolute left-0 top-10 w-[189px] flex-col items-start overflow-hidden'
        style={{
          zIndex: 1000,
          elevation: 1000,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          backgroundColor: 'transparent',
          borderRadius: 8,
          paddingVertical: 8,
        }}
      >
        {options.map((option, index) => (
          <Pressable
            key={option}
            className='w-full px-6 py-2'
            style={{
              borderWidth: 1,
              borderColor: 'rgba(255, 255, 255, 0.10)',
              backgroundColor: '#1E1E1E',
              marginTop: index === 0 ? 0 : -1,
              ...(index === 0 && {
                borderTopLeftRadius: 8,
                borderTopRightRadius: 8,
              }),
              ...(index === options.length - 1 && {
                borderBottomLeftRadius: 8,
                borderBottomRightRadius: 8,
              }),
            }}
            onPress={() => onSelect(option)}
          >
            <Text className='text-lg font-medium text-white'>{option}</Text>
          </Pressable>
        ))}
      </Box>
    )}
  </Box>
);
