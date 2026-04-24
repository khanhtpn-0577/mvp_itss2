import React, { useState, useEffect } from 'react';
import type { FilterCriteria, ValidationError } from '../../types';

interface AreaRangeFilterProps {
  areaMin?: number;
  areaMax?: number;
  errors: ValidationError[];
  onChange: (partial: Partial<FilterCriteria>) => void;
}

export function AreaRangeFilter({ areaMin, areaMax, errors, onChange }: AreaRangeFilterProps) {
  const [minRaw, setMinRaw] = useState(areaMin !== undefined ? String(areaMin) : '');
  const [maxRaw, setMaxRaw] = useState(areaMax !== undefined ? String(areaMax) : '');

  // Sync local state when props change externally (e.g. clear all)
  useEffect(() => {
    setMinRaw(areaMin !== undefined ? String(areaMin) : '');
  }, [areaMin]);

  useEffect(() => {
    setMaxRaw(areaMax !== undefined ? String(areaMax) : '');
  }, [areaMax]);

  const minErrors = errors.filter((e) => e.field === 'areaMin').map((e) => e.message);
  const maxErrors = errors.filter((e) => e.field === 'areaMax').map((e) => e.message);

  function handleMinChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value;
    setMinRaw(raw);
    if (raw === '') {
      onChange({ areaMin: undefined });
    } else {
      const num = Number(raw);
      if (!isNaN(num)) {
        onChange({ areaMin: num });
      }
    }
  }

  function handleMaxChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value;
    setMaxRaw(raw);
    if (raw === '') {
      onChange({ areaMax: undefined });
    } else {
      const num = Number(raw);
      if (!isNaN(num)) {
        onChange({ areaMax: num });
      }
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div>
        <label htmlFor="area-min" className="input-label">Diện tích tối thiểu (m²)</label>
        <input
          id="area-min"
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
        <label htmlFor="area-max" className="input-label">Diện tích tối đa (m²)</label>
        <input
          id="area-max"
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
