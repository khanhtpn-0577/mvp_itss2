import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { PriceRangeFilter } from './PriceRangeFilter';
import type { ValidationError } from '../../types';

const noErrors: ValidationError[] = [];

describe('PriceRangeFilter', () => {
  it('renders both inputs', () => {
    render(<PriceRangeFilter errors={noErrors} onChange={() => {}} />);
    expect(screen.getByLabelText('Giá tối thiểu (VNĐ)')).toBeInTheDocument();
    expect(screen.getByLabelText('Giá tối đa (VNĐ)')).toBeInTheDocument();
  });

  it('calls onChange with priceMin number when min input changes', () => {
    const onChange = vi.fn();
    render(<PriceRangeFilter errors={noErrors} onChange={onChange} />);
    fireEvent.change(screen.getByLabelText('Giá tối thiểu (VNĐ)'), { target: { value: '1000000' } });
    expect(onChange).toHaveBeenCalledWith({ priceMin: 1000000 });
  });

  it('calls onChange with priceMax number when max input changes', () => {
    const onChange = vi.fn();
    render(<PriceRangeFilter errors={noErrors} onChange={onChange} />);
    fireEvent.change(screen.getByLabelText('Giá tối đa (VNĐ)'), { target: { value: '5000000' } });
    expect(onChange).toHaveBeenCalledWith({ priceMax: 5000000 });
  });

  it('calls onChange with undefined when min input is cleared', () => {
    const onChange = vi.fn();
    render(<PriceRangeFilter priceMin={1000000} errors={noErrors} onChange={onChange} />);
    fireEvent.change(screen.getByLabelText('Giá tối thiểu (VNĐ)'), { target: { value: '' } });
    expect(onChange).toHaveBeenCalledWith({ priceMin: undefined });
  });

  it('calls onChange with undefined when max input is cleared', () => {
    const onChange = vi.fn();
    render(<PriceRangeFilter priceMax={5000000} errors={noErrors} onChange={onChange} />);
    fireEvent.change(screen.getByLabelText('Giá tối đa (VNĐ)'), { target: { value: '' } });
    expect(onChange).toHaveBeenCalledWith({ priceMax: undefined });
  });

  it('displays priceMin error from errors prop', () => {
    const errors: ValidationError[] = [{ field: 'priceMin', message: 'Giá tối thiểu không được âm' }];
    render(<PriceRangeFilter errors={errors} onChange={() => {}} />);
    expect(screen.getByText('Giá tối thiểu không được âm')).toBeInTheDocument();
  });

  it('displays priceMax error from errors prop', () => {
    const errors: ValidationError[] = [{ field: 'priceMax', message: 'Giá tối đa không được âm' }];
    render(<PriceRangeFilter errors={errors} onChange={() => {}} />);
    expect(screen.getByText('Giá tối đa không được âm')).toBeInTheDocument();
  });

  it('displays min > max error on priceMin field', () => {
    const errors: ValidationError[] = [
      { field: 'priceMin', message: 'Giá tối thiểu không được lớn hơn giá tối đa' },
    ];
    render(<PriceRangeFilter errors={errors} onChange={() => {}} />);
    expect(screen.getByText('Giá tối thiểu không được lớn hơn giá tối đa')).toBeInTheDocument();
  });

  it('shows no errors when errors prop is empty', () => {
    render(<PriceRangeFilter errors={noErrors} onChange={() => {}} />);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('initialises inputs from props', () => {
    render(<PriceRangeFilter priceMin={500000} priceMax={3000000} errors={noErrors} onChange={() => {}} />);
    expect(screen.getByLabelText('Giá tối thiểu (VNĐ)')).toHaveValue(500000);
    expect(screen.getByLabelText('Giá tối đa (VNĐ)')).toHaveValue(3000000);
  });
});
