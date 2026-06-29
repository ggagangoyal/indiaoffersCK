import React from 'react';
import CashbackBadge from './CashbackBadge';

export interface DealCardProps {
  title: string;
  rate: number;
}

export const DealCard: React.FC<DealCardProps> = ({ title, rate }) => (
  <article style={{ border: '1px solid #eee', borderRadius: 8, padding: 12 }}>
    <h3 style={{ margin: '0 0 6px' }}>{title}</h3>
    <CashbackBadge rate={rate} />
  </article>
);

export default DealCard;
