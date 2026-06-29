import React from 'react';
import CashbackBadge from '../../../components/CashbackBadge';

export default function DealDetail() {
  // Placeholder static content
  return (
    <div>
      <h1>Deal title</h1>
      <CashbackBadge rate={0.08} />
      <p>Details about the offer and terms.</p>
      <form action="#" onSubmit={(e) => { e.preventDefault(); alert('Would call /api/links'); }}>
        <button type="submit" style={{ padding: '10px 12px', borderRadius: 6, border: '1px solid #0070f3', background: '#0070f3', color: '#fff' }}>Go to Store</button>
      </form>
    </div>
  );
}
