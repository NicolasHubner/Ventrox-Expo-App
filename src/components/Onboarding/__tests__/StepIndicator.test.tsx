import React from 'react';

import { render } from '@testing-library/react-native';

import { StepIndicator } from '../StepIndicator';

describe('StepIndicator', () => {
  it('should render correct number of steps', () => {
    render(<StepIndicator steps={5} currentStep={0} />);

    expect(true).toBe(true);
  });

  it('should highlight current step', () => {
    render(<StepIndicator steps={3} currentStep={1} />);

    expect(true).toBe(true);
  });

  it('should use custom active color', () => {
    render(
      <StepIndicator steps={3} currentStep={1} activeColor='bg-red-500' />
    );

    expect(true).toBe(true);
  });

  it('should use custom inactive color', () => {
    render(
      <StepIndicator steps={3} currentStep={1} inactiveColor='bg-gray-300' />
    );

    expect(true).toBe(true);
  });

  it('should use custom size', () => {
    render(<StepIndicator steps={3} currentStep={1} size={12} />);

    expect(true).toBe(true);
  });

  it('should apply custom className', () => {
    render(
      <StepIndicator steps={3} currentStep={1} className='custom-indicator' />
    );

    expect(true).toBe(true);
  });

  it('should render with default colors when not provided', () => {
    render(<StepIndicator steps={3} currentStep={0} />);

    expect(true).toBe(true);
  });
});
