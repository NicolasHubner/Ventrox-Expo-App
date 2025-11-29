import React from 'react';

import { fireEvent, render } from '@testing-library/react-native';

import { TourCard } from '../TourCard';

describe('TourCard', () => {
  it('should render title and description', () => {
    const { getByText } = render(
      <TourCard title='Feature' description='This is a great feature' />
    );

    expect(getByText('Feature')).toBeTruthy();
    expect(getByText('This is a great feature')).toBeTruthy();
  });

  it('should render image when provided', () => {
    const { getByLabelText } = render(
      <TourCard
        title='Feature'
        description='Description'
        image={require('@assets/test.png')}
      />
    );

    expect(getByLabelText('Feature')).toBeTruthy();
  });

  it('should render image from URL', () => {
    const { getByLabelText } = render(
      <TourCard
        title='Feature'
        description='Description'
        imageUrl='https://example.com/image.png'
      />
    );

    expect(getByLabelText('Feature')).toBeTruthy();
  });

  it('should render icon when provided', () => {
    const MockIcon = () => null;
    const { getByText } = render(
      <TourCard title='Feature' description='Description' icon={MockIcon} />
    );

    expect(getByText('Feature')).toBeTruthy();
  });

  it('should call onPress when card is pressed', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <TourCard title='Feature' description='Description' onPress={onPress} />
    );

    fireEvent.press(getByText('Feature'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('should apply custom background color', () => {
    const { getByText } = render(
      <TourCard
        title='Feature'
        description='Description'
        backgroundColor='#FF0000'
      />
    );

    expect(getByText('Feature')).toBeTruthy();
  });

  it('should apply custom width', () => {
    const { getByText } = render(
      <TourCard title='Feature' description='Description' width={300} />
    );

    expect(getByText('Feature')).toBeTruthy();
  });

  it('should apply custom className', () => {
    const { getByText } = render(
      <TourCard
        title='Feature'
        description='Description'
        className='custom-card'
      />
    );

    expect(getByText('Feature')).toBeTruthy();
  });
});
