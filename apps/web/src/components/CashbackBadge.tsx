import React from 'react';

export interface CashbackBadgeProps {
  rate: number; // e.g. 0.05 for 5%
  label?: string;
  className?: string;
}

export const CashbackBadge: React.FC<CashbackBadgeProps> = ({ rate, label = 'Cashback', className }) => {
  const pct = Math.round(rate * 100);
  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        background: '#e6f4ff',
        border: '1px solid #b3d8ff',
        color: '#0056b3',
        padding: '4px 8px',
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 600,
      }}
      aria-label={`${label} ${pct}%`}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M12 1L15.09 8.26H23L17 12.74L20.18 20L12 15.27L3.82 20L7 12.74L1 8.26H8.91L12 1Z" fill="#0070f3"/>
      </svg>
      {label}: {pct}%
    </span>
  );
};

export default CashbackBadge;
