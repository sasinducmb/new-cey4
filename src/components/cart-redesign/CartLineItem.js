import React from "react";
import { Link } from "react-router-dom";
import { resolveImage, formatMoney } from "./pricing";

const TrashIcon = () => (
  <svg width="17" height="17" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
    <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" />
  </svg>
);

const HeartIcon = () => (
  <svg width="17" height="17" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15" />
  </svg>
);

/*
 * One cart / wishlist row.
 *
 * Presentational only — every action is a callback the page owns, so the
 * existing cart and wishlist reducers stay the single source of truth.
 */
const CartLineItem = ({
  item,
  currency,
  pricing,
  shipping,
  quantity,
  selected,
  onToggleSelect,
  onIncrease,
  onDecrease,
  onRemove,
  onSaveForLater,
  savedForLater,
  action,
}) => {
  const link = `${process.env.PUBLIC_URL}/product/${item._id}`;
  const variationName = item.selectedVariation?.name;

  return (
    <li className="c4cart__row">
      <label className="c4cart__select">
        <input
          type="checkbox"
          checked={selected}
          onChange={onToggleSelect}
        />
        <span className="c4cart__tick" aria-hidden="true" />
        <span className="sr-only">Select {item.name}</span>
      </label>

      <Link className="c4cart__thumb" to={link}>
        <img src={resolveImage(item.mainImage)} alt={item.name} loading="lazy" />
      </Link>

      <div className="c4cart__info">
        <Link className="c4cart__name" to={link}>
          {item.name}
          {variationName ? <span> ({variationName})</span> : null}
        </Link>

        <div className="c4cart__price">
          {formatMoney(currency, pricing.unitPrice)}
          {pricing.unitWas ? (
            <span className="c4cart__price-old">
              {formatMoney(currency, pricing.unitWas)}
            </span>
          ) : null}
        </div>

        <p className="c4cart__shipping">
          {shipping > 0
            ? `Shipping: ${formatMoney(currency, shipping)}`
            : "Free standard shipping"}
        </p>

        {item.selectedProductColor && item.selectedProductSize ? (
          <p className="c4cart__meta">
            Colour: {item.selectedProductColor} · Size: {item.selectedProductSize}
          </p>
        ) : null}
      </div>

      <div className="c4cart__tools">
        <div className="c4cart__icons">
          {onSaveForLater ? (
            <button
              type="button"
              className={savedForLater ? "c4cart__icon is-active" : "c4cart__icon"}
              onClick={onSaveForLater}
              disabled={savedForLater}
              title={savedForLater ? "In your wishlist" : "Save for later"}
              aria-label={savedForLater ? "In your wishlist" : "Save for later"}
            >
              <HeartIcon />
            </button>
          ) : null}
          <button
            type="button"
            className="c4cart__icon c4cart__icon--danger"
            onClick={onRemove}
            title="Remove"
            aria-label={`Remove ${item.name}`}
          >
            <TrashIcon />
          </button>
        </div>

        <div className="c4cart__bottom">
          <div className="c4cart__stepper">
            <button
              type="button"
              onClick={onDecrease}
              aria-label={`Decrease quantity of ${item.name}`}
            >
              −
            </button>
            <input type="text" value={quantity} readOnly aria-label="Quantity" />
            <button
              type="button"
              onClick={onIncrease}
              aria-label={`Increase quantity of ${item.name}`}
            >
              +
            </button>
          </div>
          {action}
        </div>
      </div>
    </li>
  );
};

export default CartLineItem;
