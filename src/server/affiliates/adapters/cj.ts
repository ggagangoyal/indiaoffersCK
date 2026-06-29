export type CJPostback = {
  action_id: string;
  commission_id: string;
  order_id?: string;
  sid?: string; // our clickId
  amount: string; // USD string
};

export type NormalizedTransaction = {
  network: 'cj';
  networkId: string;
  clickId?: string;
  amountMinor: number; // cents
  currency: string;
};

export function parseCJPostback(query: Record<string, string | string[] | undefined>): NormalizedTransaction {
  const sid = (query.sid as string) || undefined;
  const commissionId = (query.commission_id as string) || (query.action_id as string) || '';
  const amountStr = (query.amount as string) || '0';
  const amountMinor = Math.round(parseFloat(amountStr || '0') * 100);
  return {
    network: 'cj',
    networkId: commissionId,
    clickId: sid,
    amountMinor,
    currency: 'USD',
  };
}
