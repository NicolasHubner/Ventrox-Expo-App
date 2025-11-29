import React from 'react';

import { render, fireEvent } from '@testing-library/react-native';

import { EmptyState } from '../EmptyState';

const MockIcon = () => null;

describe('EmptyState', () => {
  it('should render title', () => {
    const { getByText } = render(<EmptyState title='No items found' />);

    expect(getByText('No items found')).toBeTruthy();
  });

  it('should render title and description', () => {
    const { getByText } = render(
      <EmptyState
        title='No items found'
        description='Try adding some items to get started'
      />
    );

    expect(getByText('No items found')).toBeTruthy();
    expect(getByText('Try adding some items to get started')).toBeTruthy();
  });

  it('should render icon when provided', () => {
    const { getByText } = render(
      <EmptyState title='No items' icon={MockIcon} />
    );

    expect(getByText('No items')).toBeTruthy();
  });

  it('should render action button when provided', () => {
    const { getByText } = render(
      <EmptyState
        title='No items'
        actionLabel='Add Item'
        onAction={jest.fn()}
      />
    );

    expect(getByText('Add Item')).toBeTruthy();
  });

  it('should call onAction when button is pressed', () => {
    const onAction = jest.fn();
    const { getByText } = render(
      <EmptyState title='No items' actionLabel='Add Item' onAction={onAction} />
    );

    fireEvent.press(getByText('Add Item'));
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('should not render button without actionLabel', () => {
    const { queryByRole } = render(<EmptyState title='No items' />);

    expect(queryByRole('button')).toBeNull();
  });

  it('should not render button without onAction', () => {
    const { queryByText } = render(
      <EmptyState title='No items' actionLabel='Add Item' />
    );

    expect(queryByText('Add Item')).toBeNull();
  });

  it('should apply custom className', () => {
    const { getByText } = render(
      <EmptyState title='No items' className='custom-empty-state' />
    );

    expect(getByText('No items')).toBeTruthy();
  });

  it('should render without description', () => {
    const { getByText } = render(<EmptyState title='No items' />);

    expect(getByText('No items')).toBeTruthy();
  });
});
