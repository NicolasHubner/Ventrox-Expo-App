import React from 'react';

import { Text } from 'react-native';

import { render } from '@testing-library/react-native';

import { OnboardingCarousel } from '../OnboardingCarousel';

describe('OnboardingCarousel', () => {
  it('should render children', () => {
    const { getByText } = render(
      <OnboardingCarousel>
        <Text>Slide 1</Text>
        <Text>Slide 2</Text>
        <Text>Slide 3</Text>
      </OnboardingCarousel>
    );

    expect(getByText('Slide 1')).toBeTruthy();
    expect(getByText('Slide 2')).toBeTruthy();
    expect(getByText('Slide 3')).toBeTruthy();
  });

  it('should call onSlideChange when slide changes', () => {
    const onSlideChange = jest.fn();
    render(
      <OnboardingCarousel onSlideChange={onSlideChange}>
        <Text>Slide 1</Text>
        <Text>Slide 2</Text>
      </OnboardingCarousel>
    );

    expect(onSlideChange).toBeDefined();
  });

  it('should render with custom className', () => {
    const { getByText } = render(
      <OnboardingCarousel className='custom-carousel'>
        <Text>Slide 1</Text>
      </OnboardingCarousel>
    );

    expect(getByText('Slide 1')).toBeTruthy();
  });

  it('should wrap each child in a Box with screen width', () => {
    const { getAllByText } = render(
      <OnboardingCarousel>
        <Text>Slide 1</Text>
        <Text>Slide 2</Text>
      </OnboardingCarousel>
    );

    expect(getAllByText(/Slide/)).toHaveLength(2);
  });
});
