import type { Listing } from '../types';

interface ListingCardProps {
  listing: Listing;
  onClick: (id: string) => void;
}

export function ListingCard({ listing, onClick }: ListingCardProps) {
  const formattedPrice = listing.price.toLocaleString('vi-VN') + ' VNĐ/tháng';

  return (
    <div className="listing-card" onClick={() => onClick(listing.id)}>
      <img
        className="listing-card-img"
        src={listing.photos[0]}
        alt={listing.title}
      />
      <div className="listing-card-body">
        <div className="listing-card-title">{listing.title}</div>
        <div className="listing-card-price">{formattedPrice}</div>
        <div className="listing-card-meta">
          <span className="listing-card-meta-item">📐 {listing.area} m²</span>
          <span className="listing-card-meta-item">📍 {listing.distance} m</span>
        </div>
      </div>
    </div>
  );
}
