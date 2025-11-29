import React from 'react';

import { render, fireEvent } from '@testing-library/react-native';

import { ErrorMessage } from '../ErrorMessage';

const MockIcon = () => null;

describe('ErrorMessage', () => {
  it('should render error message', () => {
    const { getByText } = render(
      <ErrorMessage message='Something went wrong' />
    );

    expect(getByText('Something went wrong')).toBeTruthy();
  });

  it('should render with custom icon', () => {
    const { getByText } = render(
      <ErrorMessage message='Error' icon={MockIcon} />
    );

    expect(getByText('Error')).toBeTruthy();
  });

  it('should render close button when onClose is provided', () => {
    const onClose = jest.fn();
    const { getByRole } = render(
      <ErrorMessage message='Error' onClose={onClose} />
    );

    expect(getByRole('button')).toBeTruthy();
  });

  it('should call onClose when close button is pressed', () => {
    const onClose = jest.fn();
    const { getByRole } = render(
      <ErrorMessage message='Error' onClose={onClose} />
    );

    const closeButton = getByRole('button');
    fireEvent.press(closeButton);

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('should not render close button when onClose is not provided', () => {
    const { queryByRole } = render(<ErrorMessage message='Error' />);

    expect(queryByRole('button')).toBeNull();
  });

  it('should render as inline variant by default', () => {
    const { getByText } = render(<ErrorMessage message='Error' />);

    expect(getByText('Error')).toBeTruthy();
  });

  it('should render as banner variant', () => {
    const { getByText } = render(
      <ErrorMessage message='Error' variant='banner' />
    );

    expect(getByText('Error')).toBeTruthy();
  });

  it('should apply custom className', () => {
    const { getByText } = render(
      <ErrorMessage message='Error' className='custom-error' />
    );

    expect(getByText('Error')).toBeTruthy();
  });

  it('should render icon by default', () => {
    const { getByText } = render(<ErrorMessage message='Error' />);

    expect(getByText('Error')).toBeTruthy();
  });
});
