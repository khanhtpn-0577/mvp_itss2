export type AmenityType = 'wifi' | 'air_conditioning' | 'washing_machine' | 'parking';

export interface LandlordContact {
  name: string;
  phone: string;
  preferredContact: 'phone' | 'zalo' | 'facebook';
}

export interface Listing {
  id: string;
  title: string;
  address: string;
  price: number;        // VNĐ/tháng, > 0
  area: number;         // m², > 0
  distance: number;     // mét từ HUST, >= 0
  photos: string[];     // URLs, ít nhất 1 ảnh
  amenities: AmenityType[];
  landlord: LandlordContact;
  createdAt: string;    // ISO 8601
}

export interface FilterCriteria {
  priceMin?: number;
  priceMax?: number;
  areaMin?: number;
  areaMax?: number;
  distanceMax?: number;
  amenities?: AmenityType[];
}

export interface FilterResult {
  listings: Listing[];
  totalCount: number;
}

export interface ValidationError {
  field: keyof FilterCriteria;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
}

export interface PaginationState {
  currentPage: number;  // 1-indexed
  pageSize: number;     // mặc định 10
  totalCount: number;
}
