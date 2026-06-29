import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full p-4 border-t text-sm text-gray-600">
      <div className="flex gap-4">
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
      </div>
      <div className="mt-2">© {new Date().getFullYear()} MVP Cashback</div>
    </footer>
  );
}
