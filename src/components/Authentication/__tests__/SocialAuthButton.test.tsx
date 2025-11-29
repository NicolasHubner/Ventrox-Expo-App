import React from 'react';

import { render, fireEvent } from '@testing-library/react-native';

import { SocialAuthButton } from '../SocialAuthButton';

describe('SocialAuthButton', () => {
  it('should render Apple button with correct text', () => {
    const { getByText } = render(
      <SocialAuthButton provider='apple' onPress={jest.fn()} />
    );

    expect(getByText('Continue with Apple')).toBeTruthy();
  });

  it('should render Google button with correct text', () => {
    const { getByText } = render(
      <SocialAuthButton provider='google' onPress={jest.fn()} />
    );

    expect(getByText('Continue with Google')).toBeTruthy();
  });

  it('should render Facebook button with correct text', () => {
    const { getByText } = render(
      <SocialAuthButton provider='facebook' onPress={jest.fn()} />
    );

    expect(getByText('Continue with Facebook')).toBeTruthy();
  });

  it('should render Twitter button with correct text', () => {
    const { getByText } = render(
      <SocialAuthButton provider='twitter' onPress={jest.fn()} />
    );

    expect(getByText('Continue with Twitter')).toBeTruthy();
  });

  it('should call onPress when button is pressed', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <SocialAuthButton provider='apple' onPress={onPress} />
    );

    fireEvent.press(getByText('Continue with Apple'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('should render with custom text', () => {
    const { getByText } = render(
      <SocialAuthButton
        provider='apple'
        onPress={jest.fn()}
        text='Sign in with Apple'
      />
    );

    expect(getByText('Sign in with Apple')).toBeTruthy();
  });

  it('should render with outline variant', () => {
    const { getByText } = render(
      <SocialAuthButton
        provider='apple'
        onPress={jest.fn()}
        variant='outline'
      />
    );

    expect(getByText('Continue with Apple')).toBeTruthy();
  });

  it('should render with custom icon', () => {
    const MockIcon = () => null;
    const { getByText } = render(
      <SocialAuthButton provider='apple' onPress={jest.fn()} icon={MockIcon} />
    );

    expect(getByText('Continue with Apple')).toBeTruthy();
  });

  it('should apply custom className', () => {
    const { getByText } = render(
      <SocialAuthButton
        provider='apple'
        onPress={jest.fn()}
        className='custom-button'
      />
    );

    expect(getByText('Continue with Apple')).toBeTruthy();
  });
});
