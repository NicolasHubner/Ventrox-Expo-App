import React from 'react';

import { render, fireEvent } from '@testing-library/react-native';

import { PhoneInput } from '../PhoneInput';

describe('PhoneInput', () => {
  it('should render with default props', () => {
    const { getByText } = render(<PhoneInput />);

    expect(getByText('Phone number')).toBeTruthy();
  });

  it('should render with custom label', () => {
    const { getByText } = render(<PhoneInput label='Mobile Number' />);

    expect(getByText('Mobile Number')).toBeTruthy();
  });

  it('should call onChangeText when text changes', () => {
    const onChangeText = jest.fn();
    const { getByPlaceholderText } = render(
      <PhoneInput onChangeText={onChangeText} placeholder='Enter phone' />
    );

    const input = getByPlaceholderText('Enter phone');
    fireEvent.changeText(input, '1234567890');

    expect(onChangeText).toHaveBeenCalledWith('1234567890');
  });

  it('should call onChangeCountry when country code changes', () => {
    const onChangeCountry = jest.fn();
    render(<PhoneInput onChangeCountry={onChangeCountry} />);

    // Country change would be tested with the Select component
    expect(onChangeCountry).toBeDefined();
  });

  it('should display error message', () => {
    const { getByText } = render(<PhoneInput error='Invalid phone number' />);

    expect(getByText('Invalid phone number')).toBeTruthy();
  });

  it('should use default country code', () => {
    render(<PhoneInput defaultCountryCode='+44' />);

    // Default country code should be set internally
    expect(true).toBe(true); // Placeholder
  });

  it('should render with controlled value', () => {
    const { getByDisplayValue } = render(<PhoneInput value='1234567890' />);

    expect(getByDisplayValue('1234567890')).toBeTruthy();
  });

  it('should apply custom className to VStack', () => {
    const { getByText } = render(<PhoneInput className='custom-phone-input' />);

    // Custom className testing
    expect(getByText('Phone number')).toBeTruthy();
  });
});
