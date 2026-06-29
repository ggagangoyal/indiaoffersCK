import React from 'react';

export type OfferFiltersProps = {
  q?: string;
  categoryId?: string;
  onChange?: (filters: { q?: string; categoryId?: string }) => void;
};

export default function OfferFilters({ q = '', categoryId = '', onChange }: OfferFiltersProps) {
  return (
    <div className="flex gap-2">
      <input
        placeholder="Search offers"
        value={q}
        onChange={(e) => onChange?.({ q: e.target.value, categoryId })}
      />
      <select
        value={categoryId}
        onChange={(e) => onChange?.({ q, categoryId: e.target.value })}
      >
        <option value="">All categories</option>
        <option value="1">Electronics</option>
        <option value="2">Fashion</option>
      </select>
    </div>
  );
}
