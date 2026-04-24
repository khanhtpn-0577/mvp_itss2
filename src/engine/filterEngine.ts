import type { FilterCriteria, FilterResult, Listing, ValidationError, ValidationResult } from '../types';

export function validateCriteria(criteria: FilterCriteria): ValidationResult {
  const errors: ValidationError[] = [];

  if (criteria.priceMin !== undefined && criteria.priceMin < 0) {
    errors.push({ field: 'priceMin', message: 'Giá tối thiểu không được âm' });
  }

  if (criteria.priceMax !== undefined && criteria.priceMax < 0) {
    errors.push({ field: 'priceMax', message: 'Giá tối đa không được âm' });
  }

  if (criteria.areaMin !== undefined && criteria.areaMin < 0) {
    errors.push({ field: 'areaMin', message: 'Diện tích tối thiểu không được âm' });
  }

  if (criteria.areaMax !== undefined && criteria.areaMax < 0) {
    errors.push({ field: 'areaMax', message: 'Diện tích tối đa không được âm' });
  }

  if (criteria.distanceMax !== undefined && criteria.distanceMax < 0) {
    errors.push({ field: 'distanceMax', message: 'Khoảng cách tối đa không được âm' });
  }

  if (
    criteria.priceMin !== undefined &&
    criteria.priceMax !== undefined &&
    criteria.priceMin > criteria.priceMax
  ) {
    errors.push({ field: 'priceMin', message: 'Giá tối thiểu không được lớn hơn giá tối đa' });
  }

  if (
    criteria.areaMin !== undefined &&
    criteria.areaMax !== undefined &&
    criteria.areaMin > criteria.areaMax
  ) {
    errors.push({ field: 'areaMin', message: 'Diện tích tối thiểu không được lớn hơn diện tích tối đa' });
  }

  return { valid: errors.length === 0, errors };
}

export function applyFilters(listings: Listing[], criteria: FilterCriteria): FilterResult {
  const filtered = listings.filter((listing) => {
    if (criteria.priceMin !== undefined && listing.price < criteria.priceMin) return false;
    if (criteria.priceMax !== undefined && listing.price > criteria.priceMax) return false;
    if (criteria.areaMin !== undefined && listing.area < criteria.areaMin) return false;
    if (criteria.areaMax !== undefined && listing.area > criteria.areaMax) return false;
    if (criteria.distanceMax !== undefined && listing.distance > criteria.distanceMax) return false;
    if (criteria.amenities && criteria.amenities.length > 0) {
      if (!criteria.amenities.every((a) => listing.amenities.includes(a))) return false;
    }
    return true;
  });

  return { listings: filtered, totalCount: filtered.length };
}
