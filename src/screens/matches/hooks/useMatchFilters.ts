import { useCallback, useState } from 'react';

export const useMatchFilters = () => {
  const [filtersVisible, setFiltersVisible] = useState(false);
  const [selectedTimeFilter, setSelectedTimeFilter] = useState<string>('7d');
  const [selectedStatusFilter, setSelectedStatusFilter] =
    useState<string>('All');
  const [selectedWagerFilter, setSelectedWagerFilter] = useState<string>('$10');
  const [showTimeDropdown, setShowTimeDropdown] = useState(false);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [showWagerDropdown, setShowWagerDropdown] = useState(false);

  const handleTimeDropdownToggle = useCallback(() => {
    setShowTimeDropdown(prev => !prev);
    setShowStatusDropdown(false);
    setShowWagerDropdown(false);
  }, []);

  const handleStatusDropdownToggle = useCallback(() => {
    setShowStatusDropdown(prev => !prev);
    setShowTimeDropdown(false);
    setShowWagerDropdown(false);
  }, []);

  const handleWagerDropdownToggle = useCallback(() => {
    setShowWagerDropdown(prev => !prev);
    setShowTimeDropdown(false);
    setShowStatusDropdown(false);
  }, []);

  const handleTimeFilterChange = useCallback((value: string) => {
    setSelectedTimeFilter(value);
    setShowTimeDropdown(false);
  }, []);

  const handleStatusFilterChange = useCallback((value: string) => {
    setSelectedStatusFilter(value);
    setShowStatusDropdown(false);
  }, []);

  const handleWagerFilterChange = useCallback((value: string) => {
    setSelectedWagerFilter(value);
    setShowWagerDropdown(false);
  }, []);

  return {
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
  };
};
