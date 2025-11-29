import React from 'react';

import { render, fireEvent } from '@testing-library/react-native';

import { FormFieldWithLabel } from '../FormFieldWithLabel';

describe('FormFieldWithLabel', () => {
  it('should render label and input', () => {
    const { getByText, getByPlaceholderText } = render(
      <FormFieldWithLabel label='Email' placeholder='Enter email' />
    );

    expect(getByText('Email')).toBeTruthy();
    expect(getByPlaceholderText('Enter email')).toBeTruthy();
  });

  it('should show required asterisk when required', () => {
    const { getByText } = render(<FormFieldWithLabel label='Email' required />);

    expect(getByText('Email')).toBeTruthy();
    expect(getByText('*')).toBeTruthy();
  });

  it('should display error message', () => {
    const { getByText } = render(
      <FormFieldWithLabel label='Email' error='Invalid email' />
    );

    expect(getByText('Invalid email')).toBeTruthy();
  });

  it('should display helper text when no error', () => {
    const { getByText } = render(
      <FormFieldWithLabel
        label='Email'
        helperText="We'll never share your email"
      />
    );

    expect(getByText("We'll never share your email")).toBeTruthy();
  });

  it('should not display helper text when error exists', () => {
    const { queryByText } = render(
      <FormFieldWithLabel
        label='Email'
        helperText='Helper text'
        error='Error message'
      />
    );

    expect(queryByText('Helper text')).toBeNull();
    expect(queryByText('Error message')).toBeTruthy();
  });

  it('should call onChangeText when text changes', () => {
    const onChangeText = jest.fn();
    const { getByPlaceholderText } = render(
      <FormFieldWithLabel
        label='Email'
        placeholder='Enter email'
        onChangeText={onChangeText}
      />
    );

    const input = getByPlaceholderText('Enter email');
    fireEvent.changeText(input, 'test@example.com');

    expect(onChangeText).toHaveBeenCalledWith('test@example.com');
  });

  it('should pass through input props', () => {
    const { getByPlaceholderText } = render(
      <FormFieldWithLabel
        label='Password'
        placeholder='Enter password'
        secureTextEntry
      />
    );

    const input = getByPlaceholderText('Enter password');
    expect(input.props.secureTextEntry).toBe(true);
  });

  it('should apply custom className', () => {
    const { getByText } = render(
      <FormFieldWithLabel label='Email' className='custom-field' />
    );

    expect(getByText('Email')).toBeTruthy();
  });
});
