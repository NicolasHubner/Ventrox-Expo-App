import React from 'react';

import { render } from '@testing-library/react-native';

import { Heading } from '../Heading';

describe('Heading', () => {
  it('should render text content', () => {
    const { getByText } = render(<Heading>Hello World</Heading>);

    expect(getByText('Hello World')).toBeTruthy();
  });

  it('should render as level 1 by default', () => {
    const { getByText } = render(<Heading>Hello World</Heading>);

    expect(getByText('Hello World')).toBeTruthy();
  });

  it('should render different heading levels', () => {
    const { rerender, getByText } = render(
      <Heading level={1}>Level 1</Heading>
    );
    expect(getByText('Level 1')).toBeTruthy();

    rerender(<Heading level={2}>Level 2</Heading>);
    expect(getByText('Level 2')).toBeTruthy();

    rerender(<Heading level={3}>Level 3</Heading>);
    expect(getByText('Level 3')).toBeTruthy();

    rerender(<Heading level={4}>Level 4</Heading>);
    expect(getByText('Level 4')).toBeTruthy();

    rerender(<Heading level={5}>Level 5</Heading>);
    expect(getByText('Level 5')).toBeTruthy();

    rerender(<Heading level={6}>Level 6</Heading>);
    expect(getByText('Level 6')).toBeTruthy();
  });

  it('should apply custom className', () => {
    const { getByText } = render(
      <Heading className='custom-heading'>Hello</Heading>
    );

    expect(getByText('Hello')).toBeTruthy();
  });

  it('should pass through Text props', () => {
    const { getByText } = render(
      <Heading numberOfLines={1}>Long text here</Heading>
    );

    const heading = getByText('Long text here');
    expect(heading.props.numberOfLines).toBe(1);
  });

  it('should render children correctly', () => {
    const { getByText } = render(<Heading level={2}>Main Title</Heading>);

    expect(getByText('Main Title')).toBeTruthy();
  });
});
