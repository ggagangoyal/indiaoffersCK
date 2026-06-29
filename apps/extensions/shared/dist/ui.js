export function injectBanner(text) {
    const el = document.createElement('div');
    el.textContent = text;
    el.style.position = 'fixed';
    el.style.bottom = '12px';
    el.style.right = '12px';
    el.style.background = '#0070f3';
    el.style.color = 'white';
    el.style.padding = '8px 12px';
    el.style.borderRadius = '8px';
    el.style.zIndex = '2147483647';
    document.body.appendChild(el);
    return el;
}
