export const SUPPORTED_MERCHANTS = [
  { name: 'ACME', domains: ['acme.com', 'www.acme.com'] },
  { name: 'ShopCo', domains: ['shop.co'] },
];

export function matchMerchant(host: string) {
  return SUPPORTED_MERCHANTS.find((m) => m.domains.some((d) => host.endsWith(d)));
}
