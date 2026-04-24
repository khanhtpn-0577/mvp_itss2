import { useListingStore } from '../store/listingStore';
import { PriceRangeFilter } from './filters/PriceRangeFilter';
import { AreaRangeFilter } from './filters/AreaRangeFilter';
import { DistanceFilter } from './filters/DistanceFilter';
import { AmenitiesFilter } from './filters/AmenitiesFilter';

export function FilterPanel() {
  const { state, setCriteria, clearAllCriteria } = useListingStore();
  const { criteria, validationResult } = state;
  const errors = validationResult.errors;

  const hasActiveCriteria = Object.keys(criteria).some(
    (key) => criteria[key as keyof typeof criteria] !== undefined,
  );

  return (
    <div>
      <div className="filter-panel-header">
        <span className="filter-panel-title">Bộ lọc</span>
        {hasActiveCriteria && (
          <button className="btn-clear-all" onClick={clearAllCriteria}>
            Xóa tất cả
          </button>
        )}
      </div>

      <div className="filter-section">
        <div className="filter-section-label">Giá thuê</div>
        <PriceRangeFilter
          priceMin={criteria.priceMin}
          priceMax={criteria.priceMax}
          errors={errors}
          onChange={setCriteria}
        />
      </div>

      <div className="filter-section">
        <div className="filter-section-label">Diện tích</div>
        <AreaRangeFilter
          areaMin={criteria.areaMin}
          areaMax={criteria.areaMax}
          errors={errors}
          onChange={setCriteria}
        />
      </div>

      <div className="filter-section">
        <div className="filter-section-label">Khoảng cách</div>
        <DistanceFilter
          distanceMax={criteria.distanceMax}
          errors={errors}
          onChange={setCriteria}
        />
      </div>

      <div className="filter-section">
        <div className="filter-section-label">Tiện ích</div>
        <AmenitiesFilter
          selectedAmenities={criteria.amenities}
          onChange={setCriteria}
        />
      </div>
    </div>
  );
}
