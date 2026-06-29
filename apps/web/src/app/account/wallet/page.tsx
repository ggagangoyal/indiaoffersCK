import React from 'react';

export default function WalletPage() {
  return (
    <div>
      <h1>Your wallet</h1>
      <p>Confirmed: 0 | Pending: 0 | Paid: 0</p>
      <button disabled>Request payout</button>
    </div>
  );
}
