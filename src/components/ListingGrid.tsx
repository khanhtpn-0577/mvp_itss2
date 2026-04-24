import type { Listing } from '../types';
import { ListingCard } from './ListingCard';

interface ResultSummaryProps {
  totalCount: number;
}

export function ResultSummary({ totalCount }: ResultSummaryProps) {
  if (totalCount === 0) return null;
  return (
    <div className="result-summary">
      <p className="result-count">
        Tìm thấy <strong>{totalCount}</strong> phòng trọ phù hợp
      </p>
    </div>
  );
}

interface ListingGridProps {
  listings: Listing[];
  totalCount: number;
  onListingClick: (id: string) => void;
}

export function ListingGrid({ listings, totalCount, onListingClick }: ListingGridProps) {
  if (totalCount === 0) {
    return (
      <div className="card no-results">
        <div className="no-results-icon">🔍</div>
        <div className="no-results-text">Không tìm thấy kết quả</div>
        <div className="no-results-sub">Thử thay đổi bộ lọc để xem thêm phòng trọ</div>
      </div>
    );
  }

  return (
    <div className="listing-grid">
      {listings.map((listing) => (
        <ListingCard key={listing.id} listing={listing} onClick={onListingClick} />
      ))}
    </div>
  );
}
