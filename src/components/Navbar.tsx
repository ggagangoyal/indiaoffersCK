import React from 'react';

export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between p-4 border-b">
      <div className="font-bold">MVP Cashback</div>
      <div className="flex gap-4">
        <a href="/">Home</a>
        <a href="/offers">Offers</a>
        <a href="/wallet">Wallet</a>
      </div>
    </nav>
  );
}
