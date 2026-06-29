export declare const SUPPORTED_MERCHANTS: {
    name: string;
    domains: string[];
}[];
export declare function matchMerchant(host: string): {
    name: string;
    domains: string[];
} | undefined;
