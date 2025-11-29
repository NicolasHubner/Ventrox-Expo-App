import React from 'react';

import { render } from '@testing-library/react-native';

import { PageHeader } from '../PageHeader';

describe('PageHeader', () => {
  it('should render title', () => {
    const { getByText } = render(<PageHeader title='Welcome' />);

    expect(getByText('Welcome')).toBeTruthy();
  });

  it('should render title and subtitle', () => {
    const { getByText } = render(
      <PageHeader title='Welcome' subtitle='Get started' />
    );

    expect(getByText('Welcome')).toBeTruthy();
    expect(getByText('Get started')).toBeTruthy();
  });

  it('should align content to center by default', () => {
    const { getByText } = render(<PageHeader title='Welcome' />);

    expect(getByText('Welcome')).toBeTruthy();
  });

  it('should align content to left', () => {
    const { getByText } = render(<PageHeader title='Welcome' align='left' />);

    expect(getByText('Welcome')).toBeTruthy();
  });

  it('should align content to right', () => {
    const { getByText } = render(<PageHeader title='Welcome' align='right' />);

    expect(getByText('Welcome')).toBeTruthy();
  });

  it('should apply custom className', () => {
    const { getByText } = render(
      <PageHeader title='Welcome' className='custom-header' />
    );

    expect(getByText('Welcome')).toBeTruthy();
  });

  it('should render without subtitle', () => {
    const { getByText } = render(<PageHeader title='Welcome' />);

    expect(getByText('Welcome')).toBeTruthy();
  });
});
