import { useNavigate, useParams } from 'react-router-dom';
import { useListingStore } from '../store/listingStore';
import { PhotoGallery } from '../components/detail/PhotoGallery';
import { ListingInfo } from '../components/detail/ListingInfo';
import { AmenitiesList } from '../components/detail/AmenitiesList';
import { LandlordContact } from '../components/detail/LandlordContact';

export function ListingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { state } = useListingStore();
  const navigate = useNavigate();

  const listing = state.allListings.find((l) => l.id === id);

  if (!listing) {
    return (
      <div className="detail-page">
        <button className="btn-back" onClick={() => navigate(-1)}>← Quay lại</button>
        <p>Không tìm thấy phòng trọ</p>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <button className="btn-back" onClick={() => navigate(-1)}>← Quay lại</button>

      <PhotoGallery photos={listing.photos} title={listing.title} />

      <div className="detail-grid">
        <div className="detail-main">
          <div className="detail-card">
            <ListingInfo listing={listing} />
          </div>
          <div className="detail-card">
            <AmenitiesList amenities={listing.amenities} />
          </div>
        </div>
        <div className="detail-sidebar">
          <div className="detail-card">
            <LandlordContact landlord={listing.landlord} />
          </div>
        </div>
      </div>
    </div>
  );
}
