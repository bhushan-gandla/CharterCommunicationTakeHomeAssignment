import type { Transaction } from "../models/transactions.model";

export function calculateRewardPoints(amount: number): number {
  if (amount <= 50) return 0;
  if (amount <= 100) return Math.round(amount - 50);
  return Math.round(50 + (amount - 100) * 2);
}

export function calculateRewardsByCustomer(
  transactions: Transaction[],
  customerId: string
) {
  const rewardsByMonth: { [key: string]: number } = {};
  let totalRewards = 0;

  const currentMonth = new Date().getUTCMonth();

  for (const transaction of transactions) {
    if (transaction.customerId !== customerId) {
      continue;
    }

    const date = new Date(transaction.transactionTimeStamp);
    const month = date.getUTCMonth();

    if (
      month !== currentMonth &&
      month !== (currentMonth - 1 + 12) % 12 &&
      month !== (currentMonth - 2 + 12) % 12
    ) {
      continue;
    }

    const points = calculateRewardPoints(transaction.transactionAmount);
    const monthLabel = date.toLocaleString("en-US", {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });

    rewardsByMonth[monthLabel] = (rewardsByMonth[monthLabel] || 0) + points;
    totalRewards += points;
  }

  return {
    totalRewards,
    rewardsByMonth,
  };
}