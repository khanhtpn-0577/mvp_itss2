import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { AmenitiesFilter } from './AmenitiesFilter';

describe('AmenitiesFilter', () => {
  it('renders all 4 amenity checkboxes with Vietnamese labels', () => {
    render(<AmenitiesFilter onChange={() => {}} />);
    expect(screen.getByLabelText('Wifi')).toBeInTheDocument();
    expect(screen.getByLabelText('Điều hòa')).toBeInTheDocument();
    expect(screen.getByLabelText('Máy giặt')).toBeInTheDocument();
    expect(screen.getByLabelText('Bãi đỗ xe')).toBeInTheDocument();
  });

  it('checks boxes matching selectedAmenities prop', () => {
    render(<AmenitiesFilter selectedAmenities={['wifi', 'parking']} onChange={() => {}} />);
    expect(screen.getByLabelText('Wifi')).toBeChecked();
    expect(screen.getByLabelText('Bãi đỗ xe')).toBeChecked();
    expect(screen.getByLabelText('Điều hòa')).not.toBeChecked();
    expect(screen.getByLabelText('Máy giặt')).not.toBeChecked();
  });

  it('calls onChange with added amenity when a checkbox is checked', () => {
    const onChange = vi.fn();
    render(<AmenitiesFilter selectedAmenities={['wifi']} onChange={onChange} />);
    fireEvent.click(screen.getByLabelText('Điều hòa'));
    expect(onChange).toHaveBeenCalledWith({ amenities: ['wifi', 'air_conditioning'] });
  });

  it('calls onChange with removed amenity when a checkbox is unchecked', () => {
    const onChange = vi.fn();
    render(<AmenitiesFilter selectedAmenities={['wifi', 'parking']} onChange={onChange} />);
    fireEvent.click(screen.getByLabelText('Wifi'));
    expect(onChange).toHaveBeenCalledWith({ amenities: ['parking'] });
  });

  it('calls onChange with undefined when last amenity is unchecked', () => {
    const onChange = vi.fn();
    render(<AmenitiesFilter selectedAmenities={['wifi']} onChange={onChange} />);
    fireEvent.click(screen.getByLabelText('Wifi'));
    expect(onChange).toHaveBeenCalledWith({ amenities: undefined });
  });

  it('renders all checkboxes unchecked when no selectedAmenities provided', () => {
    render(<AmenitiesFilter onChange={() => {}} />);
    const checkboxes = screen.getAllByRole('checkbox');
    checkboxes.forEach((cb) => expect(cb).not.toBeChecked());
  });
});
