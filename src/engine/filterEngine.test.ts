import { describe, it, expect } from 'vitest';
import { validateCriteria } from './filterEngine';

describe('validateCriteria', () => {
  it('returns valid for empty criteria', () => {
    expect(validateCriteria({})).toEqual({ valid: true, errors: [] });
  });

  it('returns valid for all non-negative values with min <= max', () => {
    const result = validateCriteria({
      priceMin: 1_000_000,
      priceMax: 5_000_000,
      areaMin: 10,
      areaMax: 30,
      distanceMax: 500,
    });
    expect(result).toEqual({ valid: true, errors: [] });
  });

  it('returns error for negative priceMin', () => {
    const result = validateCriteria({ priceMin: -1 });
    expect(result.valid).toBe(false);
    expect(result.errors).toHaveLength(1);
    expect(result.errors[0].field).toBe('priceMin');
  });

  it('returns error for negative priceMax', () => {
    const result = validateCriteria({ priceMax: -100 });
    expect(result.valid).toBe(false);
    expect(result.errors[0].field).toBe('priceMax');
  });

  it('returns error for negative areaMin', () => {
    const result = validateCriteria({ areaMin: -5 });
    expect(result.valid).toBe(false);
    expect(result.errors[0].field).toBe('areaMin');
  });

  it('returns error for negative areaMax', () => {
    const result = validateCriteria({ areaMax: -1 });
    expect(result.valid).toBe(false);
    expect(result.errors[0].field).toBe('areaMax');
  });

  it('returns error for negative distanceMax', () => {
    const result = validateCriteria({ distanceMax: -10 });
    expect(result.valid).toBe(false);
    expect(result.errors[0].field).toBe('distanceMax');
  });

  it('returns error when priceMin > priceMax', () => {
    const result = validateCriteria({ priceMin: 5_000_000, priceMax: 1_000_000 });
    expect(result.valid).toBe(false);
    const fields = result.errors.map((e) => e.field);
    expect(fields).toContain('priceMin');
  });

  it('returns error when areaMin > areaMax', () => {
    const result = validateCriteria({ areaMin: 50, areaMax: 20 });
    expect(result.valid).toBe(false);
    const fields = result.errors.map((e) => e.field);
    expect(fields).toContain('areaMin');
  });

  it('accumulates multiple errors', () => {
    const result = validateCriteria({ priceMin: -1, areaMax: -5, distanceMax: -100 });
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThanOrEqual(3);
  });

  it('does not produce min>max error when only one bound is defined', () => {
    expect(validateCriteria({ priceMin: 5_000_000 })).toEqual({ valid: true, errors: [] });
    expect(validateCriteria({ priceMax: 1_000_000 })).toEqual({ valid: true, errors: [] });
    expect(validateCriteria({ areaMin: 50 })).toEqual({ valid: true, errors: [] });
    expect(validateCriteria({ areaMax: 20 })).toEqual({ valid: true, errors: [] });
  });

  it('valid is true only when errors array is empty', () => {
    const valid = validateCriteria({ priceMin: 0, priceMax: 0 });
    expect(valid.valid).toBe(valid.errors.length === 0);
  });
});

import * as fc from 'fast-check';

describe('property tests: validateCriteria', () => {
  /**
   * Property 1: Negative value rejection
   * Validates: Requirements 8.1–8.5
   */
  it('property: negative priceMin always invalid', () => {
    fc.assert(
      fc.property(fc.integer({ max: -1 }), (n) => {
        const result = validateCriteria({ priceMin: n });
        return result.valid === false;
      })
    );
  });

  it('property: negative priceMax always invalid', () => {
    fc.assert(
      fc.property(fc.integer({ max: -1 }), (n) => {
        const result = validateCriteria({ priceMax: n });
        return result.valid === false;
      })
    );
  });

  it('property: negative areaMin always invalid', () => {
    fc.assert(
      fc.property(fc.integer({ max: -1 }), (n) => {
        const result = validateCriteria({ areaMin: n });
        return result.valid === false;
      })
    );
  });

  it('property: negative areaMax always invalid', () => {
    fc.assert(
      fc.property(fc.integer({ max: -1 }), (n) => {
        const result = validateCriteria({ areaMax: n });
        return result.valid === false;
      })
    );
  });

  it('property: negative distanceMax always invalid', () => {
    fc.assert(
      fc.property(fc.integer({ max: -1 }), (n) => {
        const result = validateCriteria({ distanceMax: n });
        return result.valid === false;
      })
    );
  });

  /**
   * Property 2: Min-max inversion rejection
   * Validates: Requirements 8.4, 8.5
   */
  it('property: priceMin > priceMax always invalid', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0 }),
        fc.integer({ min: 0 }),
        (a, b) => {
          const priceMin = Math.max(a, b) + 1;
          const priceMax = Math.min(a, b);
          const result = validateCriteria({ priceMin, priceMax });
          return result.valid === false;
        }
      )
    );
  });

  it('property: areaMin > areaMax always invalid', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0 }),
        fc.integer({ min: 0 }),
        (a, b) => {
          const areaMin = Math.max(a, b) + 1;
          const areaMax = Math.min(a, b);
          const result = validateCriteria({ areaMin, areaMax });
          return result.valid === false;
        }
      )
    );
  });

  /**
   * Property 3: Valid criteria acceptance
   * Validates: Requirements 8.1–8.6
   */
  it('property: valid criteria (non-negative, min <= max) always accepted', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0 }),
        fc.integer({ min: 0 }),
        fc.integer({ min: 0 }),
        fc.integer({ min: 0 }),
        fc.integer({ min: 0 }),
        (priceA, priceB, areaA, areaB, distanceMax) => {
          const priceMin = Math.min(priceA, priceB);
          const priceMax = Math.max(priceA, priceB);
          const areaMin = Math.min(areaA, areaB);
          const areaMax = Math.max(areaA, areaB);
          const result = validateCriteria({ priceMin, priceMax, areaMin, areaMax, distanceMax });
          return result.valid === true && result.errors.length === 0;
        }
      )
    );
  });
});
