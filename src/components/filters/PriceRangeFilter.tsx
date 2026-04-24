import React, { useState, useEffect } from 'react';
import type { FilterCriteria, ValidationError } from '../../types';

interface PriceRangeFilterProps {
  priceMin?: number;
  priceMax?: number;
  errors: ValidationError[];
  onChange: (partial: Partial<FilterCriteria>) => void;
}

export function PriceRangeFilter({ priceMin, priceMax, errors, onChange }: PriceRangeFilterProps) {
  const [minRaw, setMinRaw] = useState(priceMin !== undefined ? String(priceMin) : '');
  const [maxRaw, setMaxRaw] = useState(priceMax !== undefined ? String(priceMax) : '');

  // Sync local state when props change externally (e.g. clear all)
  useEffect(() => {
    setMinRaw(priceMin !== undefined ? String(priceMin) : '');
  }, [priceMin]);

  useEffect(() => {
    setMaxRaw(priceMax !== undefined ? String(priceMax) : '');
  }, [priceMax]);

  const minErrors = errors.filter((e) => e.field === 'priceMin').map((e) => e.message);
  const maxErrors = errors.filter((e) => e.field === 'priceMax').map((e) => e.message);

  function handleMinChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value;
    setMinRaw(raw);
    if (raw === '') {
      onChange({ priceMin: undefined });
    } else {
      const num = Number(raw);
      if (!isNaN(num)) {
        onChange({ priceMin: num });
      }
    }
  }

  function handleMaxChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value;
    setMaxRaw(raw);
    if (raw === '') {
      onChange({ priceMax: undefined });
    } else {
      const num = Number(raw);
      if (!isNaN(num)) {
        onChange({ priceMax: num });
      }
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div>
        <label htmlFor="price-min" className="input-label">Giá tối thiểu (VNĐ)</label>
        <input
          id="price-min"
          type="number"
          value={minRaw}
          onChange={handleMinChange}
          placeholder="Không giới hạn"
          className={`input-field${minErrors.length ? ' has-error' : ''}`}
        />
        {minErrors.map((msg) => (
          <p key={msg} role="alert" className="input-error">{msg}</p>
        ))}
      </div>
      <div>
        <label htmlFor="price-max" className="input-label">Giá tối đa (VNĐ)</label>
        <input
          id="price-max"
          type="number"
          value={maxRaw}
          onChange={handleMaxChange}
          placeholder="Không giới hạn"
          className={`input-field${maxErrors.length ? ' has-error' : ''}`}
        />
        {maxErrors.map((msg) => (
          <p key={msg} role="alert" className="input-error">{msg}</p>
        ))}
      </div>
    </div>
  );
}
