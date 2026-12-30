/**
 * Currency utilities for Mariyam Joanna Cake Studio (Coimbatore, Tamil Nadu, India).
 *
 * NOTE ON HISTORICAL CONVERSION:
 * The initial catalogue was imported with GBP (£) prices. Those values were
 * converted to configurable estimated INR (₹) amounts using GBP_TO_INR_RATE
 * and rounded to the nearest ₹50 (or ₹10 for small items under ₹500).
 * Owners should review and confirm final local INR pricing in data/cakes.json
 * or via the Admin panel.
 */

export const CURRENCY_SYMBOL = "₹";
export const CURRENCY_CODE = "INR";
export const GBP_TO_INR_RATE = 105;

export function parsePriceValue(priceStr: string): number {
  const num = parseFloat(String(priceStr).replace(/[^0-9.]/g, ""));
  return Number.isNaN(num) ? 0 : num;
}

export function formatINR(amount: number): string {
  const rounded = Math.round(amount);
  return `${CURRENCY_SYMBOL}${rounded.toLocaleString("en-IN")}`;
}

export function formatPriceDisplay(priceStr: string): string {
  const value = parsePriceValue(priceStr);
  if (value <= 0) return "Price on request";
  return formatINR(value);
}

export function convertGbpToEstimatedInr(gbpAmount: number): number {
  const raw = gbpAmount * GBP_TO_INR_RATE;
  if (raw < 500) {
    return Math.max(50, Math.round(raw / 10) * 10);
  }
  return Math.round(raw / 50) * 50;
}
