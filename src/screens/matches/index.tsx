import { Box } from '@components';
import { ScreenTabs } from '@src/components/Screen/screen-tabs';

import { MatchCard } from './components/MatchCard';
import { MatchesHeader } from './components/MatchesHeader';
import { DUMMY_MATCHES } from './constants';
import { useMatchFilters } from './hooks/useMatchFilters';
import { filterMatches } from './utils/filterMatches';
import { ScreenCustom } from '../../components/Screen/Screen';

const MatchesScreen = () => {
  const {
    filtersVisible,
    setFiltersVisible,
    selectedTimeFilter,
    selectedStatusFilter,
    selectedWagerFilter,
    showTimeDropdown,
    showStatusDropdown,
    showWagerDropdown,
    handleTimeDropdownToggle,
    handleStatusDropdownToggle,
    handleWagerDropdownToggle,
    handleTimeFilterChange,
    handleStatusFilterChange,
    handleWagerFilterChange,
  } = useMatchFilters();

  const filteredMatches = filterMatches(DUMMY_MATCHES, {
    timeFilter: selectedTimeFilter,
    statusFilter: selectedStatusFilter,
    wagerFilter: selectedWagerFilter,
  });

  return (
    <ScreenCustom
      scrollable
      withSafeAreBottom={false}
      withSafeAreaTop={false}
      bounces={false}
    >
      <ScreenTabs paddingHorizontal>
        <MatchesHeader
          filtersVisible={filtersVisible}
          setFiltersVisible={setFiltersVisible}
          selectedTimeFilter={selectedTimeFilter}
          selectedStatusFilter={selectedStatusFilter}
          selectedWagerFilter={selectedWagerFilter}
          showTimeDropdown={showTimeDropdown}
          showStatusDropdown={showStatusDropdown}
          showWagerDropdown={showWagerDropdown}
          onTimeFilterChange={handleTimeFilterChange}
          onStatusFilterChange={handleStatusFilterChange}
          onWagerFilterChange={handleWagerFilterChange}
          onTimeDropdownToggle={handleTimeDropdownToggle}
          onStatusDropdownToggle={handleStatusDropdownToggle}
          onWagerDropdownToggle={handleWagerDropdownToggle}
        />
        <Box className='h-full w-full flex-1 items-center'>
          {filteredMatches.map(match => (
            <MatchCard key={match.id} match={match} />
          ))}
        </Box>
      </ScreenTabs>
    </ScreenCustom>
  );
};

export default MatchesScreen;
