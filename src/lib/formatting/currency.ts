/**
 * Currency and Number Formatting Utilities
 * Handles Bangladeshi Taka (৳50,000) and generic international number formatting.
 */

export function formatBDT(amount: number, includeSymbol: boolean = true): string {
  if (isNaN(amount) || !isFinite(amount)) return includeSymbol ? "৳0" : "0";
  
  const absAmount = Math.abs(amount);
  const formatted = new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(absAmount);

  const sign = amount < 0 ? "-" : "";
  return includeSymbol ? `${sign}৳${formatted}` : `${sign}${formatted}`;
}

export function formatCurrency(
  amount: number,
  currencySymbol: string = "৳",
  decimals: number = 0
): string {
  if (isNaN(amount) || !isFinite(amount)) return `${currencySymbol}0`;
  
  const absAmount = Math.abs(amount);
  const formatted = new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  }).format(absAmount);

  const sign = amount < 0 ? "-" : "";
  return `${sign}${currencySymbol}${formatted}`;
}

export function parseMoneyInput(value: string | number): number {
  if (typeof value === "number") {
    if (isNaN(value) || !isFinite(value)) return 0;
    return Math.max(0, value);
  }

  if (!value || typeof value !== "string") return 0;

  let clean = value.trim().toLowerCase();
  
  // Handle shortcuts like 50k, 1lakh, 1crore
  if (clean.endsWith("k")) {
    const num = parseFloat(clean.replace("k", ""));
    return isNaN(num) ? 0 : Math.max(0, num * 1000);
  }
  if (clean.endsWith("lakh") || clean.endsWith("lac")) {
    const num = parseFloat(clean.replace(/lakh|lac/, "").trim());
    return isNaN(num) ? 0 : Math.max(0, num * 100000);
  }
  if (clean.endsWith("crore") || clean.endsWith("cr")) {
    const num = parseFloat(clean.replace(/crore|cr/, "").trim());
    return isNaN(num) ? 0 : Math.max(0, num * 10000000);
  }

  // Remove non-digit characters except period
  clean = clean.replace(/[^0-9.]/g, "");
  const parsed = parseFloat(clean);
  
  if (isNaN(parsed) || !isFinite(parsed)) return 0;
  // Cap at 100 Billion to prevent extreme overflow
  return Math.min(Math.max(0, parsed), 100_000_000_000);
}

export function formatPercentage(value: number, decimals: number = 1): string {
  if (isNaN(value) || !isFinite(value)) return "0%";
  return `${value.toFixed(decimals)}%`;
}
