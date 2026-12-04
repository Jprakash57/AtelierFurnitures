const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** Format numeric price into Indian Rupee numbering (e.g., ₹1,45,000). */
export function formatINR(amount: number): string {
  return inrFormatter.format(amount);
}
