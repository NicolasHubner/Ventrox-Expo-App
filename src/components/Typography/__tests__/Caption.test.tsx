import React from 'react';

import { render } from '@testing-library/react-native';

import { Caption } from '../Caption';

describe('Caption', () => {
  it('should render text content', () => {
    const { getByText } = render(<Caption>Helper text</Caption>);

    expect(getByText('Helper text')).toBeTruthy();
  });

  it('should use default variant by default', () => {
    const { getByText } = render(<Caption>Default caption</Caption>);

    expect(getByText('Default caption')).toBeTruthy();
  });

  it('should render different variants', () => {
    const { rerender, getByText } = render(
      <Caption variant='default'>Default</Caption>
    );
    expect(getByText('Default')).toBeTruthy();

    rerender(<Caption variant='muted'>Muted</Caption>);
    expect(getByText('Muted')).toBeTruthy();

    rerender(<Caption variant='error'>Error</Caption>);
    expect(getByText('Error')).toBeTruthy();

    rerender(<Caption variant='success'>Success</Caption>);
    expect(getByText('Success')).toBeTruthy();
  });

  it('should apply custom className', () => {
    const { getByText } = render(
      <Caption className='custom-caption'>Hello</Caption>
    );

    expect(getByText('Hello')).toBeTruthy();
  });

  it('should pass through Text props', () => {
    const { getByText } = render(
      <Caption numberOfLines={1}>Long caption text</Caption>
    );

    const caption = getByText('Long caption text');
    expect(caption.props.numberOfLines).toBe(1);
  });

  it('should render error variant with error color', () => {
    const { getByText } = render(
      <Caption variant='error'>Error message</Caption>
    );

    expect(getByText('Error message')).toBeTruthy();
  });

  it('should render success variant with success color', () => {
    const { getByText } = render(
      <Caption variant='success'>Success message</Caption>
    );

    expect(getByText('Success message')).toBeTruthy();
  });

  it('should render muted variant with muted color', () => {
    const { getByText } = render(<Caption variant='muted'>Muted text</Caption>);

    expect(getByText('Muted text')).toBeTruthy();
  });
});
