import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ListingStoreProvider } from './store/listingStore';
import { ListingListPage } from './pages/ListingListPage';
import { ListingDetailPage } from './pages/ListingDetailPage';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-logo">BK</div>
        <div>
          <span className="navbar-title">HUST Housing</span>
          <span className="navbar-subtitle">Tìm nhà trọ sinh viên</span>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ListingStoreProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<ListingListPage />} />
          <Route path="/listing/:id" element={<ListingDetailPage />} />
        </Routes>
      </ListingStoreProvider>
    </BrowserRouter>
  );
}

export default App;
