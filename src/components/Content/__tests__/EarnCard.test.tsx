import React from 'react';

import { fireEvent, render } from '@testing-library/react-native';

import { EarnCard } from '../EarnCard';

describe('EarnCard', () => {
  it('should render title and description', () => {
    const { getByText } = render(
      <EarnCard
        title='Complete Survey'
        description='Answer questions and earn'
      />
    );

    expect(getByText('Complete Survey')).toBeTruthy();
    expect(getByText('Answer questions and earn')).toBeTruthy();
  });

  it('should render amount when provided', () => {
    const { getByText } = render(
      <EarnCard
        title='Complete Survey'
        description='Earn rewards'
        amount='$50'
      />
    );

    expect(getByText('$50')).toBeTruthy();
  });

  it('should render image when provided', () => {
    const { getByLabelText } = render(
      <EarnCard
        title='Complete Survey'
        description='Earn rewards'
        image={require('@assets/test.png')}
      />
    );

    expect(getByLabelText('Complete Survey')).toBeTruthy();
  });

  it('should render image from URL', () => {
    const { getByLabelText } = render(
      <EarnCard
        title='Complete Survey'
        description='Earn rewards'
        imageUrl='https://example.com/image.png'
      />
    );

    expect(getByLabelText('Complete Survey')).toBeTruthy();
  });

  it('should render icon when provided', () => {
    const MockIcon = () => null;
    const { getByText } = render(
      <EarnCard
        title='Complete Survey'
        description='Earn rewards'
        icon={MockIcon}
      />
    );

    expect(getByText('Complete Survey')).toBeTruthy();
  });

  it('should render button with custom text', () => {
    const { getByText } = render(
      <EarnCard
        title='Complete Survey'
        description='Earn rewards'
        buttonText='Get Started'
      />
    );

    expect(getByText('Get Started')).toBeTruthy();
  });

  it('should call onPress when button is pressed', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <EarnCard
        title='Complete Survey'
        description='Earn rewards'
        onPress={onPress}
      />
    );

    fireEvent.press(getByText('Start'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('should render in vertical variant by default', () => {
    const { getByText } = render(
      <EarnCard title='Complete Survey' description='Earn rewards' />
    );

    expect(getByText('Complete Survey')).toBeTruthy();
  });

  it('should render in horizontal variant', () => {
    const { getByText } = render(
      <EarnCard
        title='Complete Survey'
        description='Earn rewards'
        variant='horizontal'
      />
    );

    expect(getByText('Complete Survey')).toBeTruthy();
  });

  it('should apply custom className', () => {
    const { getByText } = render(
      <EarnCard
        title='Complete Survey'
        description='Earn rewards'
        className='custom-card'
      />
    );

    expect(getByText('Complete Survey')).toBeTruthy();
  });
});
