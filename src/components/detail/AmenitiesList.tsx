import type { AmenityType } from '../../types';

interface AmenitiesListProps {
  amenities: AmenityType[];
}

const AMENITY_CONFIG: Record<AmenityType, { label: string; icon: string }> = {
  wifi: { label: 'Wifi', icon: '📶' },
  air_conditioning: { label: 'Điều hòa', icon: '❄️' },
  washing_machine: { label: 'Máy giặt', icon: '🫧' },
  parking: { label: 'Bãi đỗ xe', icon: '🅿️' },
};

export function AmenitiesList({ amenities }: AmenitiesListProps) {
  return (
    <div>
      <div className="detail-card-title">Tiện ích</div>
      {amenities.length === 0 ? (
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Không có tiện ích</p>
      ) : (
        <div className="amenity-tags">
          {amenities.map((amenity) => (
            <span key={amenity} className="amenity-tag">
              {AMENITY_CONFIG[amenity].icon} {AMENITY_CONFIG[amenity].label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
