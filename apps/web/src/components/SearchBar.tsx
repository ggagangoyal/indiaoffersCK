import React, { useState, FormEvent } from 'react';

export interface SearchBarProps {
  initialQuery?: string;
  placeholder?: string;
  onSearch: (query: string) => void;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  initialQuery = '',
  placeholder = 'Search deals, stores, categories…',
  onSearch,
  className,
}) => {
  const [query, setQuery] = useState(initialQuery);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  return (
    <form onSubmit={submit} className={className} role="search" aria-label="Search deals">
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          type="search"
          aria-label="Search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          style={{ flex: 1, padding: '10px 12px', borderRadius: 6, border: '1px solid #ccc' }}
        />
        <button
          type="submit"
          aria-label="Search button"
          style={{ padding: '10px 14px', borderRadius: 6, border: '1px solid #0070f3', background: '#0070f3', color: '#fff' }}
        >
          Search
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
