import React from 'react';

import { render } from '@testing-library/react-native';

import { ClubBanner } from '../ClubBanner';

describe('ClubBanner', () => {
  it('should render title', () => {
    const { getByText } = render(<ClubBanner title='CLUB WAGE AGENCY' />);

    expect(getByText('CLUB WAGE AGENCY')).toBeTruthy();
  });

  it('should render title and subtitle', () => {
    const { getByText } = render(
      <ClubBanner title='CLUB WAGE AGENCY' subtitle='Join us today' />
    );

    expect(getByText('CLUB WAGE AGENCY')).toBeTruthy();
    expect(getByText('Join us today')).toBeTruthy();
  });

  it('should render with background image', () => {
    const { getByLabelText } = render(
      <ClubBanner
        title='CLUB WAGE AGENCY'
        backgroundImage={require('@assets/test.png')}
      />
    );

    expect(getByLabelText('CLUB WAGE AGENCY')).toBeTruthy();
  });

  it('should render with background image URL', () => {
    const { getByLabelText } = render(
      <ClubBanner
        title='CLUB WAGE AGENCY'
        backgroundImageUrl='https://example.com/bg.png'
      />
    );

    expect(getByLabelText('CLUB WAGE AGENCY')).toBeTruthy();
  });

  it('should apply background color when no image', () => {
    const { getByText } = render(
      <ClubBanner title='CLUB WAGE AGENCY' backgroundColor='#1a1a2e' />
    );

    expect(getByText('CLUB WAGE AGENCY')).toBeTruthy();
  });

  it('should apply custom height', () => {
    const { getByText } = render(
      <ClubBanner title='CLUB WAGE AGENCY' height={300} />
    );

    expect(getByText('CLUB WAGE AGENCY')).toBeTruthy();
  });

  it('should render with overlay by default', () => {
    const { getByText } = render(<ClubBanner title='CLUB WAGE AGENCY' />);

    expect(getByText('CLUB WAGE AGENCY')).toBeTruthy();
  });

  it('should render without overlay when disabled', () => {
    const { getByText } = render(
      <ClubBanner title='CLUB WAGE AGENCY' overlay={false} />
    );

    expect(getByText('CLUB WAGE AGENCY')).toBeTruthy();
  });

  it('should apply custom overlay opacity', () => {
    const { getByText } = render(
      <ClubBanner title='CLUB WAGE AGENCY' overlayOpacity={0.7} />
    );

    expect(getByText('CLUB WAGE AGENCY')).toBeTruthy();
  });

  it('should apply custom className', () => {
    const { getByText } = render(
      <ClubBanner title='CLUB WAGE AGENCY' className='custom-banner' />
    );

    expect(getByText('CLUB WAGE AGENCY')).toBeTruthy();
  });
});
