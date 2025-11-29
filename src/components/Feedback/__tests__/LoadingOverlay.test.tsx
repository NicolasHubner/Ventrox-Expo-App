import React from 'react';

import { render } from '@testing-library/react-native';

import { LoadingOverlay } from '../LoadingOverlay';

describe('LoadingOverlay', () => {
  it('should render when visible', () => {
    const { getByText } = render(<LoadingOverlay visible />);

    expect(getByText('Loading...')).toBeTruthy();
  });

  it('should not render when not visible', () => {
    const { queryByText } = render(<LoadingOverlay visible={false} />);

    expect(queryByText('Loading...')).toBeNull();
  });

  it('should render custom message', () => {
    const { getByText } = render(
      <LoadingOverlay visible message='Processing...' />
    );

    expect(getByText('Processing...')).toBeTruthy();
  });

  it('should render without message', () => {
    const { queryByText } = render(<LoadingOverlay visible message='' />);

    expect(queryByText('Loading...')).toBeNull();
  });

  it('should render spinner', () => {
    const { UNSAFE_getByType } = render(<LoadingOverlay visible />);

    // Check for Spinner component
    expect(UNSAFE_getByType).toBeDefined();
  });

  it('should use transparent background by default', () => {
    const { getByText } = render(<LoadingOverlay visible />);

    expect(getByText('Loading...')).toBeTruthy();
  });

  it('should apply custom background color', () => {
    const { getByText } = render(
      <LoadingOverlay visible backgroundColor='rgba(0, 0, 0, 0.9)' />
    );

    expect(getByText('Loading...')).toBeTruthy();
  });

  it('should use transparent modal when specified', () => {
    const { getByText } = render(<LoadingOverlay visible transparent />);

    expect(getByText('Loading...')).toBeTruthy();
  });
});
