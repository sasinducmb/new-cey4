import React from "react";

/*
 * Payment method picker.
 *
 * Only "Card" is live: the order is created first, then the server opens a
 * Stripe Checkout session and the browser is redirected to Stripe's own
 * hosted page. Card details are entered there, never on this site — so
 * this section deliberately has no card-number fields to collect them.
 *
 * The other three tiles are shown because the design calls for them, but
 * stay disabled until a backend provider exists for each.
 */
export const PAYMENT_METHODS = [
  { id: "card", label: "Card", note: "Visa, Mastercard, Amex", available: true },
  { id: "koko", label: "koko", note: "Not available yet", available: false },
  { id: "paypal", label: "PayPal", note: "Not available yet", available: false },
  { id: "cod", label: "COD", note: "Not available yet", available: false },
];

const CardIcon = () => (
  <svg width="17" height="17" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v1h14V4a1 1 0 0 0-1-1zm13 4H1v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1z" />
  </svg>
);

const LockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 1a2 2 0 0 0-2 2v4h4V3a2 2 0 0 0-2-2M5 3a3 3 0 1 1 6 0v4h1.5A1.5 1.5 0 0 1 14 8.5v5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 13.5v-5A1.5 1.5 0 0 1 3.5 7H5z" />
  </svg>
);

const PaymentMethods = ({ value, onChange }) => (
  <div className="c4co__payment">
    <div className="c4co__methods" role="radiogroup" aria-label="Payment method">
      {PAYMENT_METHODS.map((method) => (
        <label
          key={method.id}
          className={[
            "c4co__method",
            value === method.id ? "c4co__method--active" : "",
            method.available ? "" : "c4co__method--disabled",
          ]
            .filter(Boolean)
            .join(" ")}
          title={method.available ? method.label : `${method.label} — ${method.note}`}
        >
          <input
            type="radio"
            name="c4co-payment"
            value={method.id}
            checked={value === method.id}
            disabled={!method.available}
            onChange={() => onChange(method.id)}
          />
          {method.id === "card" ? <CardIcon /> : null}
          <span>{method.label}</span>
          {!method.available ? <em>Soon</em> : null}
        </label>
      ))}
    </div>

    <div className="c4co__paynote">
      <p>
        <LockIcon />
        You&rsquo;ll be taken to our secure payment provider to enter your card
        details after placing the order. Card numbers are never entered on, or
        stored by, this site.
      </p>
    </div>
  </div>
);

export default PaymentMethods;
