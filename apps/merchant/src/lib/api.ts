export async function apiFetch(path: string, init?: RequestInit) {
  const base = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
  const res = await fetch(base + path, { credentials: 'include', ...init });
  if (!res.ok) throw new Error(`API ${res.status}`);
  return res.json();
}
