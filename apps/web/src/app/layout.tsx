import React from 'react';
import './globals.css';

export const metadata = { title: 'Cashback Deals', description: 'Find the best cashback offers' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif' }}>
        <header style={{ padding: '12px 20px', borderBottom: '1px solid #eee' }}>
          <a href="/" style={{ fontSize: 18, fontWeight: 700, textDecoration: 'none', color: '#111' }}>Cashback</a>
        </header>
        <main style={{ padding: '20px', maxWidth: 1024, margin: '0 auto' }}>{children}</main>
      </body>
    </html>
  );
}
