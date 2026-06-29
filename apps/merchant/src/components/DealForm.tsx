import React, { useState } from 'react';

export default function DealForm() {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [cashbackRate, setRate] = useState(0.05);
  return (
    <form onSubmit={(e) => { e.preventDefault(); alert(`Would create deal: ${title}`); }}>
      <label>Title<input value={title} onChange={(e) => setTitle(e.target.value)} /></label>
      <label>URL<input value={url} onChange={(e) => setUrl(e.target.value)} /></label>
      <label>Rate<input type="number" step="0.01" value={cashbackRate} onChange={(e) => setRate(parseFloat(e.target.value))} /></label>
      <button type="submit">Save</button>
    </form>
  );
}
