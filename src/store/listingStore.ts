import React, { createContext, useContext, useReducer } from 'react';
import type { FilterCriteria, FilterResult, Listing, PaginationState, ValidationResult } from '../types';
import { applyFilters, validateCriteria } from '../engine/filterEngine';
import { listings as allListingsData } from '../data/listings';

// ─── State ────────────────────────────────────────────────────────────────────

export interface ListingStoreState {
  allListings: Listing[];
  criteria: FilterCriteria;
  filteredResult: FilterResult;
  pagination: PaginationState;
  validationResult: ValidationResult;
}

// ─── Actions ──────────────────────────────────────────────────────────────────

type Action =
  | { type: 'SET_CRITERIA'; payload: Partial<FilterCriteria> }
  | { type: 'CLEAR_CRITERIA'; payload: keyof FilterCriteria }
  | { type: 'CLEAR_ALL_CRITERIA' }
  | { type: 'SET_PAGE'; payload: number };

// ─── Reducer ──────────────────────────────────────────────────────────────────

function computeFilteredResult(
  allListings: Listing[],
  criteria: FilterCriteria,
  validationResult: ValidationResult,
  prevFilteredResult: FilterResult,
): FilterResult {
  if (!validationResult.valid) return prevFilteredResult;
  return applyFilters(allListings, criteria);
}

function reducer(state: ListingStoreState, action: Action): ListingStoreState {
  switch (action.type) {
    case 'SET_CRITERIA': {
      const newCriteria: FilterCriteria = { ...state.criteria, ...action.payload };
      const validationResult = validateCriteria(newCriteria);
      const filteredResult = computeFilteredResult(
        state.allListings,
        newCriteria,
        validationResult,
        state.filteredResult,
      );
      return {
        ...state,
        criteria: newCriteria,
        validationResult,
        filteredResult,
        pagination: {
          ...state.pagination,
          currentPage: 1,
          totalCount: filteredResult.totalCount,
        },
      };
    }

    case 'CLEAR_CRITERIA': {
      const newCriteria = { ...state.criteria };
      delete newCriteria[action.payload];
      const validationResult = validateCriteria(newCriteria);
      const filteredResult = computeFilteredResult(
        state.allListings,
        newCriteria,
        validationResult,
        state.filteredResult,
      );
      return {
        ...state,
        criteria: newCriteria,
        validationResult,
        filteredResult,
        pagination: {
          ...state.pagination,
          currentPage: 1,
          totalCount: filteredResult.totalCount,
        },
      };
    }

    case 'CLEAR_ALL_CRITERIA': {
      const newCriteria: FilterCriteria = {};
      const validationResult = validateCriteria(newCriteria);
      const filteredResult = applyFilters(state.allListings, newCriteria);
      return {
        ...state,
        criteria: newCriteria,
        validationResult,
        filteredResult,
        pagination: {
          ...state.pagination,
          currentPage: 1,
          totalCount: filteredResult.totalCount,
        },
      };
    }

    case 'SET_PAGE': {
      return {
        ...state,
        pagination: {
          ...state.pagination,
          currentPage: action.payload,
        },
      };
    }

    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

export interface ListingStoreContextType {
  state: ListingStoreState;
  setCriteria: (partial: Partial<FilterCriteria>) => void;
  clearCriteria: (field: keyof FilterCriteria) => void;
  clearAllCriteria: () => void;
  setPage: (page: number) => void;
  pagedListings: Listing[];
  totalPages: number;
}

const ListingStoreContext = createContext<ListingStoreContextType | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

function createInitialState(allListings: Listing[]): ListingStoreState {
  const criteria: FilterCriteria = {};
  const validationResult = validateCriteria(criteria);
  const filteredResult = applyFilters(allListings, criteria);
  return {
    allListings,
    criteria,
    filteredResult,
    validationResult,
    pagination: {
      currentPage: 1,
      pageSize: 10,
      totalCount: filteredResult.totalCount,
    },
  };
}

export function ListingStoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, allListingsData, createInitialState);

  const setCriteria = (partial: Partial<FilterCriteria>) =>
    dispatch({ type: 'SET_CRITERIA', payload: partial });

  const clearCriteria = (field: keyof FilterCriteria) =>
    dispatch({ type: 'CLEAR_CRITERIA', payload: field });

  const clearAllCriteria = () => dispatch({ type: 'CLEAR_ALL_CRITERIA' });

  const setPage = (page: number) => dispatch({ type: 'SET_PAGE', payload: page });

  const { currentPage, pageSize } = state.pagination;
  const totalPages = Math.ceil(state.filteredResult.totalCount / pageSize);
  const pagedListings = state.filteredResult.listings.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  return React.createElement(
    ListingStoreContext.Provider,
    { value: { state, setCriteria, clearCriteria, clearAllCriteria, setPage, pagedListings, totalPages } },
    children,
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useListingStore(): ListingStoreContextType {
  const ctx = useContext(ListingStoreContext);
  if (!ctx) {
    throw new Error('useListingStore must be used within a ListingStoreProvider');
  }
  return ctx;
}
