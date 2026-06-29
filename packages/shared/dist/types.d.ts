export interface User {
    _id?: string;
    email: string;
    role: 'user' | 'merchant' | 'admin';
    referralCode?: string;
    referredBy?: string | null;
}
export interface Deal {
    _id?: string;
    merchantId: string;
    title: string;
    description?: string;
    category?: string;
    url: string;
    cashbackRate: number;
    active: boolean;
    tags?: string[];
}
export interface WalletHistoryItem {
    type: 'credit' | 'debit';
    amount: number;
    reason: string;
    at: string;
}
export interface Wallet {
    userId: string;
    pending: number;
    confirmed: number;
    paid: number;
    history: WalletHistoryItem[];
}
export interface Payout {
    userId: string;
    amount: number;
    method: string;
    details?: Record<string, unknown>;
    status: 'requested' | 'approved' | 'paid' | 'rejected';
}
