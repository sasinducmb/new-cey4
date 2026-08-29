import React from "react";
import { resolveImage, formatMoney } from "../cart-redesign/pricing";

const TRUST = [
  {
    title: "Fast Delivery",
    text: "Refund if package lost · Refund if items damaged · Refund if no delivery in 30 days",
    icon: (
      <path d="M0 3.5A1.5 1.5 0 0 1 1.5 2h7A1.5 1.5 0 0 1 10 3.5V5h1.02a1.5 1.5 0 0 1 1.17.563l1.481 1.85a1.5 1.5 0 0 1 .329.938V10.5a1.5 1.5 0 0 1-1.5 1.5H12a2 2 0 1 1-4 0H6a2 2 0 1 1-3.998-.085A1.5 1.5 0 0 1 0 10.5zM12 10h1.5a.5.5 0 0 0 .5-.5V8.35a.5.5 0 0 0-.11-.312l-1.48-1.85A.5.5 0 0 0 12.02 6H12zM4 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2m6 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2" />
    ),
  },
  {
    title: "Security & Privacy",
    text: "Safe payments · Secure personal details",
    icon: (
      <path d="M5.338 1.59a61 61 0 0 0-2.837.856.48.48 0 0 0-.328.39c-.554 4.157.726 7.19 2.253 9.188a10.7 10.7 0 0 0 2.287 2.233c.346.244.652.42.893.533q.18.085.293.118a1 1 0 0 0 .101-.025q.114-.034.294-.118c.24-.113.547-.29.893-.533a10.7 10.7 0 0 0 2.287-2.233c1.527-1.997 2.807-5.031 2.253-9.188a.48.48 0 0 0-.328-.39c-.651-.213-1.75-.56-2.837-.855C9.552 1.29 8.531 1.067 8 1.067c-.53 0-1.552.223-2.662.524" />
    ),
  },
  {
    title: "Safe Payments",
    text: "With popular payment partners, your personal details are safe",
    icon: (
      <path d="M8 1a2 2 0 0 0-2 2v4H5V3a3 3 0 0 1 6 0v4h-1V3a2 2 0 0 0-2-2M3 7h10a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1" />
    ),
  },
];

/*
 * Order summary shown alongside the checkout form.
 * Every figure comes from getCheckoutTotals — the same numbers sent to
 * the order endpoint as `overallTotal`.
 */
const CheckoutSummary = ({ currency, totals, deliveryLabel }) => (
  <aside className="c4co__summary" aria-labelledby="c4co-summary-title">
    <div className="c4co__summary-card">
      <h2 className="c4co__summary-title" id="c4co-summary-title">
        Order Summary
      </h2>

      <ul className="c4co__summary-items">
        {totals.lines.map(({ item, qty, lineTotal }) => (
          <li key={item.cartItemId || item._id}>
            <span className="c4co__summary-thumb">
              <img src={resolveImage(item.mainImage)} alt="" loading="lazy" />
            </span>
            <span className="c4co__summary-info">
              <span className="c4co__summary-name">
                {item.name}
                {item.selectedVariation?.name ? (
                  <em> ({item.selectedVariation.name})</em>
                ) : null}
              </span>
              <span className="c4co__summary-qty">Qty {qty}</span>
            </span>
            <span className="c4co__summary-price">
              {formatMoney(currency, lineTotal)}
            </span>
          </li>
        ))}
      </ul>

      <dl className="c4co__totals">
        <div>
          <dt>Items total</dt>
          <dd className={totals.itemsDiscount > 0 ? "is-struck" : ""}>
            {formatMoney(currency, totals.itemsTotal)}
          </dd>
        </div>
        {totals.itemsDiscount > 0 ? (
          <div>
            <dt>Items discount</dt>
            <dd className="is-discount">
              −{formatMoney(currency, totals.itemsDiscount)}
            </dd>
          </div>
        ) : null}
        <div>
          <dt>Shipping{deliveryLabel ? ` (${deliveryLabel})` : ""}</dt>
          <dd>
            {totals.delivery > 0 ? formatMoney(currency, totals.delivery) : "Free"}
          </dd>
        </div>
      </dl>

      <div className="c4co__grand">
        <span>Estimated total</span>
        <strong>{formatMoney(currency, totals.total)}</strong>
      </div>
      <p className="c4co__vat">Includes VAT</p>
    </div>

    <ul className="c4co__trust">
      {TRUST.map((block) => (
        <li key={block.title}>
          <h3>
            <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              {block.icon}
            </svg>
            {block.title}
          </h3>
          <p>{block.text}</p>
        </li>
      ))}
    </ul>
  </aside>
);

export default CheckoutSummary;
