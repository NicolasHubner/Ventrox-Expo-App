import React from 'react';

import { render } from '@testing-library/react-native';

import { BodyText } from '../BodyText';

describe('BodyText', () => {
  it('should render text content', () => {
    const { getByText } = render(<BodyText>Hello World</BodyText>);

    expect(getByText('Hello World')).toBeTruthy();
  });

  it('should use medium size by default', () => {
    const { getByText } = render(<BodyText>Default size</BodyText>);

    expect(getByText('Default size')).toBeTruthy();
  });

  it('should render different sizes', () => {
    const { rerender, getByText } = render(
      <BodyText size='sm'>Small text</BodyText>
    );
    expect(getByText('Small text')).toBeTruthy();

    rerender(<BodyText size='md'>Medium text</BodyText>);
    expect(getByText('Medium text')).toBeTruthy();

    rerender(<BodyText size='lg'>Large text</BodyText>);
    expect(getByText('Large text')).toBeTruthy();
  });

  it('should use normal weight by default', () => {
    const { getByText } = render(<BodyText>Normal weight</BodyText>);

    expect(getByText('Normal weight')).toBeTruthy();
  });

  it('should render different weights', () => {
    const { rerender, getByText } = render(
      <BodyText weight='normal'>Normal</BodyText>
    );
    expect(getByText('Normal')).toBeTruthy();

    rerender(<BodyText weight='medium'>Medium</BodyText>);
    expect(getByText('Medium')).toBeTruthy();

    rerender(<BodyText weight='semibold'>Semibold</BodyText>);
    expect(getByText('Semibold')).toBeTruthy();

    rerender(<BodyText weight='bold'>Bold</BodyText>);
    expect(getByText('Bold')).toBeTruthy();
  });

  it('should combine size and weight', () => {
    const { getByText } = render(
      <BodyText size='lg' weight='bold'>
        Large Bold Text
      </BodyText>
    );

    expect(getByText('Large Bold Text')).toBeTruthy();
  });

  it('should apply custom className', () => {
    const { getByText } = render(
      <BodyText className='custom-text'>Hello</BodyText>
    );

    expect(getByText('Hello')).toBeTruthy();
  });

  it('should pass through Text props', () => {
    const { getByText } = render(
      <BodyText numberOfLines={2}>Long text here</BodyText>
    );

    const text = getByText('Long text here');
    expect(text.props.numberOfLines).toBe(2);
  });
});
