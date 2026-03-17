export type TransactionOrigin = "WEB" | "MOBILE" | "POS" | "ATM";

export interface Transaction {
  customerName: string;
  transactionAmount: number;
  transactionOrigin: TransactionOrigin;
  transactionTimeStamp: string;
  customerId: string
}

export interface RewardSummary {
  totalRewards: number;
  monthlyRewards: Record<string, number>;
}