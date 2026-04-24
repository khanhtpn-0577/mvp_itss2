import { useNavigate } from 'react-router-dom';
import { useListingStore } from '../store/listingStore';
import { FilterPanel } from '../components/FilterPanel';
import { ListingGrid, ResultSummary } from '../components/ListingGrid';
import { Pagination } from '../components/Pagination';

export function ListingListPage() {
  const { state, pagedListings, totalPages, setPage } = useListingStore();
  const { filteredResult, pagination } = state;
  const navigate = useNavigate();

  return (
    <div className="page-layout">
      <aside className="sidebar">
        <div className="card filter-panel">
          <FilterPanel />
        </div>
      </aside>

      <main className="main-content">
        <ResultSummary totalCount={filteredResult.totalCount} />
        <ListingGrid
          listings={pagedListings}
          totalCount={filteredResult.totalCount}
          onListingClick={(id) => navigate(`/listing/${id}`)}
        />
        <Pagination
          currentPage={pagination.currentPage}
          totalPages={totalPages}
          totalCount={filteredResult.totalCount}
          pageSize={pagination.pageSize}
          onPageChange={setPage}
        />
      </main>
    </div>
  );
}
