import React from 'react';
import SearchBar from '../components/SearchBar';
import CashbackBadge from '../components/CashbackBadge';

export default function HomePage() {
  return (
    <div>
      <h1>Featured deals</h1>
      <SearchBar onSearch={(q) => console.log('search', q)} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16, marginTop: 12 }}>
        {[{ title: '10% off at ACME', rate: 0.1 }, { title: '5% on ShopCo', rate: 0.05 }].map((d) => (
          <article key={d.title} style={{ border: '1px solid #eee', borderRadius: 8, padding: 12 }}>
            <h3 style={{ margin: '0 0 6px' }}>{d.title}</h3>
            <CashbackBadge rate={d.rate} />
            <div style={{ marginTop: 10 }}>
              <button style={{ padding: '8px 10px', border: '1px solid #0070f3', background: '#0070f3', color: '#fff', borderRadius: 6 }}>Go to store</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
