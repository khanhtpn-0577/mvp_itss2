import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { AreaRangeFilter } from './AreaRangeFilter';
import type { ValidationError } from '../../types';

const noErrors: ValidationError[] = [];

describe('AreaRangeFilter', () => {
  it('renders both inputs', () => {
    render(<AreaRangeFilter errors={noErrors} onChange={() => {}} />);
    expect(screen.getByLabelText('Diện tích tối thiểu (m²)')).toBeInTheDocument();
    expect(screen.getByLabelText('Diện tích tối đa (m²)')).toBeInTheDocument();
  });

  it('calls onChange with areaMin number when min input changes', () => {
    const onChange = vi.fn();
    render(<AreaRangeFilter errors={noErrors} onChange={onChange} />);
    fireEvent.change(screen.getByLabelText('Diện tích tối thiểu (m²)'), { target: { value: '20' } });
    expect(onChange).toHaveBeenCalledWith({ areaMin: 20 });
  });

  it('calls onChange with areaMax number when max input changes', () => {
    const onChange = vi.fn();
    render(<AreaRangeFilter errors={noErrors} onChange={onChange} />);
    fireEvent.change(screen.getByLabelText('Diện tích tối đa (m²)'), { target: { value: '50' } });
    expect(onChange).toHaveBeenCalledWith({ areaMax: 50 });
  });

  it('calls onChange with undefined when min input is cleared', () => {
    const onChange = vi.fn();
    render(<AreaRangeFilter areaMin={20} errors={noErrors} onChange={onChange} />);
    fireEvent.change(screen.getByLabelText('Diện tích tối thiểu (m²)'), { target: { value: '' } });
    expect(onChange).toHaveBeenCalledWith({ areaMin: undefined });
  });

  it('calls onChange with undefined when max input is cleared', () => {
    const onChange = vi.fn();
    render(<AreaRangeFilter areaMax={50} errors={noErrors} onChange={onChange} />);
    fireEvent.change(screen.getByLabelText('Diện tích tối đa (m²)'), { target: { value: '' } });
    expect(onChange).toHaveBeenCalledWith({ areaMax: undefined });
  });

  it('displays areaMin error from errors prop', () => {
    const errors: ValidationError[] = [{ field: 'areaMin', message: 'Diện tích tối thiểu không được âm' }];
    render(<AreaRangeFilter errors={errors} onChange={() => {}} />);
    expect(screen.getByText('Diện tích tối thiểu không được âm')).toBeInTheDocument();
  });

  it('displays areaMax error from errors prop', () => {
    const errors: ValidationError[] = [{ field: 'areaMax', message: 'Diện tích tối đa không được âm' }];
    render(<AreaRangeFilter errors={errors} onChange={() => {}} />);
    expect(screen.getByText('Diện tích tối đa không được âm')).toBeInTheDocument();
  });

  it('displays min > max error on areaMin field', () => {
    const errors: ValidationError[] = [
      { field: 'areaMin', message: 'Diện tích tối thiểu không được lớn hơn diện tích tối đa' },
    ];
    render(<AreaRangeFilter errors={errors} onChange={() => {}} />);
    expect(screen.getByText('Diện tích tối thiểu không được lớn hơn diện tích tối đa')).toBeInTheDocument();
  });

  it('shows no errors when errors prop is empty', () => {
    render(<AreaRangeFilter errors={noErrors} onChange={() => {}} />);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('initialises inputs from props', () => {
    render(<AreaRangeFilter areaMin={15} areaMax={40} errors={noErrors} onChange={() => {}} />);
    expect(screen.getByLabelText('Diện tích tối thiểu (m²)')).toHaveValue(15);
    expect(screen.getByLabelText('Diện tích tối đa (m²)')).toHaveValue(40);
  });
});
