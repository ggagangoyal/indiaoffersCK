export async function getTrackedLink(merchantUrl) {
    const base = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
    const res = await fetch(base + '/api/links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: merchantUrl }),
    });
    if (!res.ok)
        return merchantUrl;
    const data = await res.json();
    return data.redirectUrl || merchantUrl;
}
