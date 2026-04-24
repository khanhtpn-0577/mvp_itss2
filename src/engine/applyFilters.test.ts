import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { applyFilters } from './filterEngine';
import { listings } from '../data/listings';
import type { FilterCriteria } from '../types';

const AMENITIES = ['wifi', 'air_conditioning', 'washing_machine', 'parking'] as const;

// Arbitraries
const amenitiesArb = fc.subarray(AMENITIES);

const validCriteriaArb = fc.record<FilterCriteria>({
  priceMin: fc.option(fc.integer({ min: 0, max: 10_000_000 }), { nil: undefined }),
  priceMax: fc.option(fc.integer({ min: 0, max: 10_000_000 }), { nil: undefined }),
  distanceMax: fc.option(fc.integer({ min: 0, max: 5000 }), { nil: undefined }),
  amenities: fc.option(amenitiesArb, { nil: undefined }),
});

describe('property tests: applyFilters', () => {
  /**
   * Property 4: Empty criteria returns all
   * Validates: Requirements 2.3, 6.2
   */
  it('property: empty criteria returns all listings', () => {
    fc.assert(
      fc.property(fc.constant({}), (criteria) => {
        const result = applyFilters(listings, criteria);
        return (
          result.totalCount === listings.length &&
          result.listings.length === listings.length
        );
      })
    );
  });

  /**
   * Property 5: Filter monotonicity
   * Validates: Requirements 2.3, 3.3, 4.2, 5.2
   */
  it('property: adding a filter criterion never increases result count', () => {
    const baseResult = applyFilters(listings, {});

    fc.assert(
      fc.property(
        fc.oneof(
          fc.record({ priceMin: fc.integer({ min: 0, max: 10_000_000 }) }),
          fc.record({ priceMax: fc.integer({ min: 0, max: 10_000_000 }) }),
          fc.record({ distanceMax: fc.integer({ min: 0, max: 5000 }) }),
          fc.record({ amenities: amenitiesArb.filter((a) => a.length > 0) }),
        ),
        (criteria) => {
          const result = applyFilters(listings, criteria);
          return result.totalCount <= baseResult.totalCount;
        }
      )
    );
  });

  /**
   * Property 6: Price range correctness
   * Validates: Requirements 2.3
   */
  it('property: every result listing satisfies priceMin <= price <= priceMax', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: 10_000_000 }),
        fc.integer({ min: 0, max: 10_000_000 }),
        (a, b) => {
          const priceMin = Math.min(a, b);
          const priceMax = Math.max(a, b);
          const result = applyFilters(listings, { priceMin, priceMax });
          return result.listings.every(
            (l) => l.price >= priceMin && l.price <= priceMax
          );
        }
      )
    );
  });

  /**
   * Property 7: Distance correctness
   * Validates: Requirements 4.2
   */
  it('property: every result listing satisfies distance <= distanceMax', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: 5000 }),
        (distanceMax) => {
          const result = applyFilters(listings, { distanceMax });
          return result.listings.every((l) => l.distance <= distanceMax);
        }
      )
    );
  });

  /**
   * Property 8: Amenities subset correctness
   * Validates: Requirements 5.2
   */
  it('property: every result listing contains all required amenities', () => {
    fc.assert(
      fc.property(
        amenitiesArb,
        (amenities) => {
          const result = applyFilters(listings, { amenities });
          return result.listings.every((l) =>
            amenities.every((a) => l.amenities.includes(a))
          );
        }
      )
    );
  });

  /**
   * Property 9: totalCount consistency
   * Validates: Requirements 6.2
   */
  it('property: totalCount always equals listings.length in result', () => {
    fc.assert(
      fc.property(validCriteriaArb, (criteria) => {
        const result = applyFilters(listings, criteria);
        return result.totalCount === result.listings.length;
      })
    );
  });
});
