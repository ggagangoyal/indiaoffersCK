import React, { useState } from 'react';
import SearchBar from '../../components/SearchBar';
import CategoryFilter from '../../components/CategoryFilter';

const categories = ['Fashion', 'Electronics', 'Travel', 'Food'];

export default function DealsPage() {
  const [cat, setCat] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  return (
    <div>
      <h1>Browse deals</h1>
      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end' }}>
        <SearchBar onSearch={setQuery} />
        <CategoryFilter categories={categories} selected={cat} onChange={setCat} />
      </div>
      <p style={{ marginTop: 10, color: '#666' }}>Query: {query || '—'} | Category: {cat || 'All'}</p>
    </div>
  );
}
