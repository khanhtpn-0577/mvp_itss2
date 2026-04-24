import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { DistanceFilter } from './DistanceFilter';
import type { ValidationError } from '../../types';

const noErrors: ValidationError[] = [];

describe('DistanceFilter', () => {
  it('renders the distance input', () => {
    render(<DistanceFilter errors={noErrors} onChange={() => {}} />);
    expect(screen.getByLabelText('Khoảng cách tối đa (m)')).toBeInTheDocument();
  });

  it('calls onChange with distanceMax number when input changes', () => {
    const onChange = vi.fn();
    render(<DistanceFilter errors={noErrors} onChange={onChange} />);
    fireEvent.change(screen.getByLabelText('Khoảng cách tối đa (m)'), { target: { value: '500' } });
    expect(onChange).toHaveBeenCalledWith({ distanceMax: 500 });
  });

  it('calls onChange with undefined when input is cleared', () => {
    const onChange = vi.fn();
    render(<DistanceFilter distanceMax={500} errors={noErrors} onChange={onChange} />);
    fireEvent.change(screen.getByLabelText('Khoảng cách tối đa (m)'), { target: { value: '' } });
    expect(onChange).toHaveBeenCalledWith({ distanceMax: undefined });
  });

  it('shows inline error when value is negative', () => {
    const onChange = vi.fn();
    render(<DistanceFilter errors={noErrors} onChange={onChange} />);
    fireEvent.change(screen.getByLabelText('Khoảng cách tối đa (m)'), { target: { value: '-1' } });
    expect(screen.getByText('Khoảng cách tối đa không được âm')).toBeInTheDocument();
  });

  it('displays distanceMax error from errors prop', () => {
    const errors: ValidationError[] = [{ field: 'distanceMax', message: 'Khoảng cách tối đa không được âm' }];
    render(<DistanceFilter errors={errors} onChange={() => {}} />);
    expect(screen.getByText('Khoảng cách tối đa không được âm')).toBeInTheDocument();
  });

  it('shows no errors when errors prop is empty and value is valid', () => {
    render(<DistanceFilter errors={noErrors} onChange={() => {}} />);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('initialises input from props', () => {
    render(<DistanceFilter distanceMax={1000} errors={noErrors} onChange={() => {}} />);
    expect(screen.getByLabelText('Khoảng cách tối đa (m)')).toHaveValue(1000);
  });
});
