import React, { useState, useEffect } from 'react';
import type { FilterCriteria, ValidationError } from '../../types';

interface DistanceFilterProps {
  distanceMax?: number;
  errors: ValidationError[];
  onChange: (partial: Partial<FilterCriteria>) => void;
}

export function DistanceFilter({ distanceMax, errors, onChange }: DistanceFilterProps) {
  const [raw, setRaw] = useState(distanceMax !== undefined ? String(distanceMax) : '');

  useEffect(() => {
    setRaw(distanceMax !== undefined ? String(distanceMax) : '');
  }, [distanceMax]);

  const num = raw !== '' ? Number(raw) : undefined;
  const inlineError = num !== undefined && num < 0 ? 'Khoảng cách tối đa không được âm' : null;
  const propErrors = errors.filter((e) => e.field === 'distanceMax').map((e) => e.message);
  const allErrors = inlineError ? [inlineError, ...propErrors] : propErrors;

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setRaw(value);
    if (value === '') {
      onChange({ distanceMax: undefined });
    } else {
      const parsed = Number(value);
      if (!isNaN(parsed)) {
        onChange({ distanceMax: parsed });
      }
    }
  }

  return (
    <div>
      <label htmlFor="distance-max" className="input-label">Khoảng cách tối đa (m)</label>
      <input
        id="distance-max"
        type="number"
        value={raw}
        onChange={handleChange}
        placeholder="Không giới hạn"
        className={`input-field${allErrors.length ? ' has-error' : ''}`}
      />
      {allErrors.map((msg) => (
        <p key={msg} role="alert" className="input-error">{msg}</p>
      ))}
    </div>
  );
}
