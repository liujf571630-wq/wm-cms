export function createQuoteRecord(currency: string, amount: number) {
  return {
    currency,
    amount,
    status: "draft" as const
  };
}
