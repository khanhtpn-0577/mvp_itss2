# HUST Student Housing

Ứng dụng tìm nhà trọ dành cho sinh viên Đại học Bách Khoa Hà Nội (HUST). Cho phép sinh viên tìm kiếm, lọc và xem thông tin chi tiết các phòng trọ xung quanh khu vực trường.

## Tính năng

- Xem danh sách phòng trọ với ảnh, giá, diện tích, khoảng cách
- Lọc theo giá, diện tích, khoảng cách đến trường, tiện ích
- Kết hợp nhiều bộ lọc cùng lúc
- Xem chi tiết phòng trọ: thư viện ảnh, thông tin, tiện ích, liên hệ chủ nhà
- Phân trang kết quả

## Yêu cầu

- [Node.js](https://nodejs.org/) >= 18
- npm >= 9

## Cài đặt và chạy

```bash
# 1. Clone repo
git clone https://github.com/khanhtpn-0577/mvp_itss2.git
cd mvp_itss2

# 2. Cài dependencies
npm install

# 3. Chạy dev server
npm run dev
```

Mở trình duyệt tại **http://localhost:5173**

## Các lệnh khác

```bash
# Chạy tests
npm test

# Build production
npm run build

# Preview bản build
npm run preview
```

## Cấu trúc project

```
src/
├── components/
│   ├── filters/        # PriceRangeFilter, AreaRangeFilter, DistanceFilter, AmenitiesFilter
│   ├── detail/         # PhotoGallery, ListingInfo, AmenitiesList, LandlordContact
│   ├── FilterPanel.tsx
│   ├── ListingCard.tsx
│   ├── ListingGrid.tsx
│   └── Pagination.tsx
├── data/
│   └── listings.ts     # Mock data (28 phòng trọ)
├── engine/
│   └── filterEngine.ts # Pure functions: validateCriteria, applyFilters
├── pages/
│   ├── ListingListPage.tsx
│   └── ListingDetailPage.tsx
├── store/
│   └── listingStore.ts # React Context state management
└── types/
    └── index.ts        # TypeScript interfaces
```

## Tech stack

- React 18 + TypeScript
- Vite
- React Router v6
- Vitest + Testing Library
- fast-check (property-based testing)
