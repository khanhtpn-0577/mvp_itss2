import { renderHook, act } from '@testing-library/react';
import React from 'react';
import { ListingStoreProvider, useListingStore } from './listingStore';
import { listings as allListings } from '../data/listings';

const wrapper = ({ children }: { children: React.ReactNode }) =>
  React.createElement(ListingStoreProvider, null, children);

describe('ListingStore', () => {
  it('setCriteria triggers re-filter — only listings with price <= 2000000 remain', () => {
    const { result } = renderHook(() => useListingStore(), { wrapper });

    act(() => {
      result.current.setCriteria({ priceMax: 2000000 });
    });

    const { listings } = result.current.state.filteredResult;
    expect(listings.length).toBeGreaterThan(0);
    expect(listings.every((l) => l.price <= 2000000)).toBe(true);
  });

  it('clearCriteria removes correct field but keeps other criteria', () => {
    const { result } = renderHook(() => useListingStore(), { wrapper });

    act(() => {
      result.current.setCriteria({ priceMax: 2000000, distanceMax: 500 });
    });

    act(() => {
      result.current.clearCriteria('priceMax');
    });

    const { criteria } = result.current.state;
    expect(criteria.priceMax).toBeUndefined();
    expect(criteria.distanceMax).toBe(500);
  });

  it('clearAllCriteria resets criteria to {} and returns all listings', () => {
    const { result } = renderHook(() => useListingStore(), { wrapper });

    act(() => {
      result.current.setCriteria({ priceMax: 2000000, distanceMax: 300 });
    });

    act(() => {
      result.current.clearAllCriteria();
    });

    expect(result.current.state.criteria).toEqual({});
    expect(result.current.state.filteredResult.totalCount).toBe(allListings.length);
  });

  it('pagination resets to page 1 when criteria changes', () => {
    const { result } = renderHook(() => useListingStore(), { wrapper });

    // Navigate to page 2 first
    act(() => {
      result.current.setPage(2);
    });
    expect(result.current.state.pagination.currentPage).toBe(2);

    // Change criteria — should reset to page 1
    act(() => {
      result.current.setCriteria({ priceMax: 5000000 });
    });

    expect(result.current.state.pagination.currentPage).toBe(1);
  });
});
