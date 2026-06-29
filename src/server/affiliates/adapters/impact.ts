export type ImpactPostback = {
  event_id: string;
  subId1?: string; // our clickId
  amount?: string;
  currency?: string;
};

export type NormalizedTransaction = {
  network: 'impact';
  networkId: string;
  clickId?: string;
  amountMinor: number;
  currency: string;
};

export function parseImpactPostback(query: Record<string, string | string[] | undefined>): NormalizedTransaction {
  const clickId = (query.subId1 as string) || undefined;
  const eventId = (query.event_id as string) || '';
  const amountStr = (query.amount as string) || '0';
  const currency = (query.currency as string) || 'USD';
  const amountMinor = Math.round(parseFloat(amountStr || '0') * 100);
  return {
    network: 'impact',
    networkId: eventId,
    clickId,
    amountMinor,
    currency,
  };
}
