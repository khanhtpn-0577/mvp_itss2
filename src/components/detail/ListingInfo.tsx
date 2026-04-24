import type { Listing } from '../../types';

interface ListingInfoProps {
  listing: Listing;
}

export function ListingInfo({ listing }: ListingInfoProps) {
  const formattedPrice = listing.price.toLocaleString('vi-VN') + ' VNĐ/tháng';

  return (
    <div>
      <div className="detail-card-title">Thông tin phòng trọ</div>
      <h1 className="detail-listing-title">{listing.title}</h1>
      <p className="detail-listing-address">📍 {listing.address}</p>
      <p className="detail-listing-price">{formattedPrice}</p>

      <div style={{ marginTop: 20 }}>
        <div className="info-row">
          <span className="info-row-icon">📐</span>
          <span className="info-row-label">Diện tích</span>
          <span className="info-row-value">{listing.area} m²</span>
        </div>
        <div className="info-row">
          <span className="info-row-icon">🏫</span>
          <span className="info-row-label">Cách HUST</span>
          <span className="info-row-value">{listing.distance} m</span>
        </div>
      </div>
    </div>
  );
}
