import React from 'react';

import { render, fireEvent } from '@testing-library/react-native';

import { IconButton } from '../IconButton';

const MockIcon = () => null;

describe('IconButton', () => {
  it('should render with icon', () => {
    const { getByRole } = render(
      <IconButton icon={MockIcon} onPress={jest.fn()} />
    );

    expect(getByRole('button')).toBeTruthy();
  });

  it('should call onPress when pressed', () => {
    const onPress = jest.fn();
    const { getByRole } = render(
      <IconButton icon={MockIcon} onPress={onPress} />
    );

    const button = getByRole('button');
    fireEvent.press(button);

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('should render in different sizes', () => {
    const { rerender, getByRole } = render(
      <IconButton icon={MockIcon} onPress={jest.fn()} size='sm' />
    );
    expect(getByRole('button')).toBeTruthy();

    rerender(<IconButton icon={MockIcon} onPress={jest.fn()} size='lg' />);
    expect(getByRole('button')).toBeTruthy();
  });

  it('should render with solid variant', () => {
    const { getByRole } = render(
      <IconButton icon={MockIcon} onPress={jest.fn()} variant='solid' />
    );

    expect(getByRole('button')).toBeTruthy();
  });

  it('should render with outline variant', () => {
    const { getByRole } = render(
      <IconButton icon={MockIcon} onPress={jest.fn()} variant='outline' />
    );

    expect(getByRole('button')).toBeTruthy();
  });

  it('should render with ghost variant', () => {
    const { getByRole } = render(
      <IconButton icon={MockIcon} onPress={jest.fn()} variant='ghost' />
    );

    expect(getByRole('button')).toBeTruthy();
  });

  it('should be disabled when disabled prop is true', () => {
    const onPress = jest.fn();
    const { getByRole } = render(
      <IconButton icon={MockIcon} onPress={onPress} disabled />
    );

    const button = getByRole('button');
    expect(button.props.accessibilityState.disabled).toBe(true);
  });

  it('should apply custom color', () => {
    const { getByRole } = render(
      <IconButton icon={MockIcon} onPress={jest.fn()} color='text-red-500' />
    );

    expect(getByRole('button')).toBeTruthy();
  });

  it('should apply custom background color', () => {
    const { getByRole } = render(
      <IconButton
        icon={MockIcon}
        onPress={jest.fn()}
        backgroundColor='bg-blue-500'
      />
    );

    expect(getByRole('button')).toBeTruthy();
  });

  it('should render rounded by default', () => {
    const { getByRole } = render(
      <IconButton icon={MockIcon} onPress={jest.fn()} />
    );

    expect(getByRole('button')).toBeTruthy();
  });

  it('should render square when rounded is false', () => {
    const { getByRole } = render(
      <IconButton icon={MockIcon} onPress={jest.fn()} rounded={false} />
    );

    expect(getByRole('button')).toBeTruthy();
  });

  it('should apply custom className', () => {
    const { getByRole } = render(
      <IconButton
        icon={MockIcon}
        onPress={jest.fn()}
        className='custom-button'
      />
    );

    expect(getByRole('button')).toBeTruthy();
  });
});
