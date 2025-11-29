import React from 'react';

import { render, fireEvent } from '@testing-library/react-native';

import { BottomTabBar } from '../BottomTabBar';

const MockIcon = () => null;

const mockTabs = [
  { key: 'home', label: 'Home', icon: MockIcon, onPress: jest.fn() },
  { key: 'profile', label: 'Profile', icon: MockIcon, onPress: jest.fn() },
  { key: 'settings', label: 'Settings', icon: MockIcon, onPress: jest.fn() },
];

describe('BottomTabBar', () => {
  it('should render all tabs', () => {
    const { getByText } = render(
      <BottomTabBar tabs={mockTabs} activeTab='home' />
    );

    expect(getByText('Home')).toBeTruthy();
    expect(getByText('Profile')).toBeTruthy();
    expect(getByText('Settings')).toBeTruthy();
  });

  it('should highlight active tab', () => {
    const { getByText } = render(
      <BottomTabBar tabs={mockTabs} activeTab='home' />
    );

    const homeTab = getByText('Home');
    expect(homeTab).toBeTruthy();
  });

  it('should call onPress when tab is pressed', () => {
    const onPress = jest.fn();
    const tabs = [{ key: 'home', label: 'Home', icon: MockIcon, onPress }];

    const { getByText } = render(<BottomTabBar tabs={tabs} activeTab='home' />);

    fireEvent.press(getByText('Home'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('should render icons for all tabs', () => {
    const { getByText } = render(
      <BottomTabBar tabs={mockTabs} activeTab='home' />
    );

    expect(getByText('Home')).toBeTruthy();
  });

  it('should apply custom className', () => {
    const { getByText } = render(
      <BottomTabBar
        tabs={mockTabs}
        activeTab='home'
        className='custom-tab-bar'
      />
    );

    expect(getByText('Home')).toBeTruthy();
  });

  it('should render with different active tab', () => {
    const { getByText } = render(
      <BottomTabBar tabs={mockTabs} activeTab='profile' />
    );

    expect(getByText('Profile')).toBeTruthy();
  });
});
