export type ProductType = "business-cards" | "flyers" | "postcards" | "banners";

export interface QuoteInput {
  product: ProductType;
  quantity: number;
  turnaround: "standard" | "rush";
  coating: "none" | "matte" | "gloss" | "soft-touch";
  size: "standard" | "large";
}

const baseRates: Record<ProductType, number> = {
  "business-cards": 0.12,
  flyers: 0.24,
  postcards: 0.28,
  banners: 24
};

const coatingMultiplier = {
  none: 1,
  matte: 1.08,
  gloss: 1.12,
  "soft-touch": 1.22
} as const;

const sizeMultiplier = {
  standard: 1,
  large: 1.35
} as const;

const turnaroundMultiplier = {
  standard: 1,
  rush: 1.25
} as const;

export function calculateQuote(input: QuoteInput) {
  const base = baseRates[input.product] * input.quantity;
  const subtotal = base * coatingMultiplier[input.coating] * sizeMultiplier[input.size] * turnaroundMultiplier[input.turnaround];
  const setup = input.product === "banners" ? 18 : 8;
  const shipping = subtotal > 250 ? 0 : 14.95;
  const total = subtotal + setup + shipping;

  return {
    subtotal: round(subtotal),
    setup: round(setup),
    shipping: round(shipping),
    total: round(total)
  };
}

function round(value: number) {
  return Math.round(value * 100) / 100;
}
