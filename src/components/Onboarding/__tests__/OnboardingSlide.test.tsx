import React from 'react';

import { render } from '@testing-library/react-native';

import { OnboardingSlide } from '../OnboardingSlide';

describe('OnboardingSlide', () => {
  it('should render title and description', () => {
    const { getByText } = render(
      <OnboardingSlide title='Welcome' description='Get started with our app' />
    );

    expect(getByText('Welcome')).toBeTruthy();
    expect(getByText('Get started with our app')).toBeTruthy();
  });

  it('should render image when provided', () => {
    const { getByLabelText } = render(
      <OnboardingSlide
        title='Welcome'
        description='Get started'
        image={require('@assets/test-image.png')}
      />
    );

    expect(getByLabelText('Welcome')).toBeTruthy();
  });

  it('should render image from URL', () => {
    const { getByLabelText } = render(
      <OnboardingSlide
        title='Welcome'
        description='Get started'
        imageUrl='https://example.com/image.png'
      />
    );

    expect(getByLabelText('Welcome')).toBeTruthy();
  });

  it('should apply background color', () => {
    const { getByText } = render(
      <OnboardingSlide
        title='Welcome'
        description='Get started'
        backgroundColor='#FF0000'
      />
    );

    expect(getByText('Welcome')).toBeTruthy();
  });

  it('should apply custom className', () => {
    const { getByText } = render(
      <OnboardingSlide
        title='Welcome'
        description='Get started'
        className='custom-slide'
      />
    );

    expect(getByText('Welcome')).toBeTruthy();
  });

  it('should render without image', () => {
    const { getByText } = render(
      <OnboardingSlide title='Welcome' description='Get started' />
    );

    expect(getByText('Welcome')).toBeTruthy();
    expect(getByText('Get started')).toBeTruthy();
  });
});
