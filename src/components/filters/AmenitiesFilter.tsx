import type { AmenityType, FilterCriteria } from '../../types';

interface AmenitiesFilterProps {
  selectedAmenities?: AmenityType[];
  onChange: (partial: Partial<FilterCriteria>) => void;
}

const AMENITY_LABELS: { value: AmenityType; label: string }[] = [
  { value: 'wifi', label: 'Wifi' },
  { value: 'air_conditioning', label: 'Điều hòa' },
  { value: 'washing_machine', label: 'Máy giặt' },
  { value: 'parking', label: 'Bãi đỗ xe' },
];

export function AmenitiesFilter({ selectedAmenities = [], onChange }: AmenitiesFilterProps) {
  function handleChange(amenity: AmenityType, checked: boolean) {
    const next = checked
      ? [...selectedAmenities, amenity]
      : selectedAmenities.filter((a) => a !== amenity);
    onChange({ amenities: next.length > 0 ? next : undefined });
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
      {AMENITY_LABELS.map(({ value, label }) => (
        <label key={value} className="checkbox-label">
          <input
            type="checkbox"
            checked={selectedAmenities.includes(value)}
            onChange={(e) => handleChange(value, e.target.checked)}
          />
          {label}
        </label>
      ))}
    </div>
  );
}
