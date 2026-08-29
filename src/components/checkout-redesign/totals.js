import { getDiscountPrice } from "../../helpers/product";

/*
 * Delivery options, mapped onto the values the order/payment flow already
 * understands. `""` is the standard free service; the two premium tiers
 * price themselves from the product's own premium fields.
 */
export const DELIVERY_OPTIONS = [
  {
    value: "",
    label: "Standard Delivery",
    note: "3–5 business days",
    premiumKey: null,
  },
  {
    value: "one-day-premium",
    label: "Premium One Day Service",
    note: "Next business day",
    premiumKey: "oneDayPremium",
  },
  {
    value: "two-day-premium",
    label: "Express Two Day Service",
    note: "1–2 business days",
    premiumKey: "twoDayPremium",
  },
];

/* A line's unit price, with reseller deduction then percentage discount. */
const lineUnits = (item, currency, isReseller) => {
  const rate = currency.currencyRate || 1;

  let base;
  if (item.selectedVariation) {
    const variationPrice = item.selectedVariation.price;
    base = variationPrice.basePrice;
    if (isReseller && variationPrice.resellerPrice) {
      base -= variationPrice.resellerPrice;
    }
  } else {
    base = item.price.basePrice;
    if (isReseller && item.resellerPrice) {
      base -= item.resellerPrice;
    }
  }

  const discounted = getDiscountPrice(base, item.discount);
  const listUnit = +(base * rate).toFixed(2);
  const payUnit =
    discounted === null ? listUnit : +(discounted * rate).toFixed(2);

  return { listUnit, payUnit, hasDiscount: discounted !== null };
};

/*
 * Premium delivery cost for one line, using the same rule the checkout
 * already applied: the first-item rate for a single unit, the
 * second-item rate once the line holds more than one, and the premium
 * counted once per line (not per unit) — which is what the order total
 * has always been built from.
 */
const linePremium = (item, premiumKey) => {
  if (!premiumKey) return 0;
  const source = item.selectedVariation
    ? item.selectedVariation.price
    : item.price;
  const key = (item.quantity || 1) > 1 ? `${premiumKey}SecondItem` : premiumKey;
  return Number(source?.[key] || 0);
};

/*
 * Totals for the whole checkout.
 * `total` is what gets sent as `overallTotal` and charged by Stripe.
 */
export const getCheckoutTotals = (items, currency, isReseller, deliveryValue) => {
  const option =
    DELIVERY_OPTIONS.find((o) => o.value === deliveryValue) ||
    DELIVERY_OPTIONS[0];

  let itemsTotal = 0;
  let itemsDiscount = 0;
  let delivery = 0;

  const lines = items.map((item) => {
    const qty = item.quantity || 1;
    const { listUnit, payUnit } = lineUnits(item, currency, isReseller);

    itemsTotal += listUnit * qty;
    itemsDiscount += (listUnit - payUnit) * qty;
    delivery += linePremium(item, option.premiumKey);

    return { item, qty, listUnit, payUnit, lineTotal: +(payUnit * qty).toFixed(2) };
  });

  const subtotal = itemsTotal - itemsDiscount;
  return {
    lines,
    itemsTotal: +itemsTotal.toFixed(2),
    itemsDiscount: +itemsDiscount.toFixed(2),
    subtotal: +subtotal.toFixed(2),
    delivery: +delivery.toFixed(2),
    total: +(subtotal + delivery).toFixed(2),
  };
};

/* Cost of each delivery option, so the radio cards can show real prices. */
export const getDeliveryQuotes = (items, currency, isReseller) =>
  DELIVERY_OPTIONS.map((option) => ({
    ...option,
    cost: +items
      .reduce((sum, item) => sum + linePremium(item, option.premiumKey), 0)
      .toFixed(2),
  }));
