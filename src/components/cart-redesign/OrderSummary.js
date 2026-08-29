import React from "react";
import { Link } from "react-router-dom";
import { resolveImage, formatMoney } from "./pricing";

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
 * Order summary card.
 *
 * The totals shown are the whole cart's — that is what /checkout charges.
 * The row checkboxes are for bulk removal, not partial checkout.
 */
const OrderSummary = ({
  currency,
  items,
  itemsTotal,
  itemsDiscount,
  shipping,
  estimatedTotal,
  checkoutDisabled,
}) => (
  <aside className="c4cart__summary" aria-labelledby="c4cart-summary-title">
    <h2 className="c4cart__summary-title" id="c4cart-summary-title">
      Order Summary
    </h2>

    <div className="c4cart__summary-card">
      {items.length ? (
        <div className="c4cart__summary-thumbs">
          {items.slice(0, 3).map((item) => (
            <span className="c4cart__summary-thumb" key={item.cartItemId || item._id}>
              <img src={resolveImage(item.mainImage)} alt="" loading="lazy" />
            </span>
          ))}
          {items.length > 3 ? (
            <span className="c4cart__summary-thumb c4cart__summary-thumb--more">
              +{items.length - 3}
            </span>
          ) : null}
        </div>
      ) : null}

      <dl className="c4cart__totals">
        <div>
          <dt>Items total</dt>
          <dd className={itemsDiscount > 0 ? "is-struck" : ""}>
            {formatMoney(currency, itemsTotal)}
          </dd>
        </div>
        {itemsDiscount > 0 ? (
          <div>
            <dt>Items discount</dt>
            <dd className="is-discount">−{formatMoney(currency, itemsDiscount)}</dd>
          </div>
        ) : null}
        <div>
          <dt>Shipping</dt>
          <dd>{shipping > 0 ? formatMoney(currency, shipping) : "Free"}</dd>
        </div>
      </dl>

      <div className="c4cart__grand">
        <span>Estimated total</span>
        <strong>{formatMoney(currency, estimatedTotal)}</strong>
      </div>
      <p className="c4cart__vat">Includes VAT</p>
    </div>

    <Link
      className={
        checkoutDisabled
          ? "c4cart__btn c4cart__btn--checkout is-disabled"
          : "c4cart__btn c4cart__btn--checkout"
      }
      to={process.env.PUBLIC_URL + "/checkout"}
      aria-disabled={checkoutDisabled}
      onClick={(e) => checkoutDisabled && e.preventDefault()}
    >
      Proceed To Checkout
    </Link>
    <Link
      className="c4cart__btn c4cart__btn--ghost"
      to={process.env.PUBLIC_URL + "/shop-grid-standard"}
    >
      ← Continue Shopping
    </Link>

    {/* Premium delivery options are chosen on the checkout page. */}
    <p className="c4cart__note">
      Standard delivery is free. Premium and express options can be added at
      checkout.
    </p>

    <ul className="c4cart__trust">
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

export default OrderSummary;
