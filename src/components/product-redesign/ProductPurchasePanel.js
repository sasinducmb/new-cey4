import React, { Fragment, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getProductCartQuantity } from "../../helpers/product";
import { addToCart } from "../../store/slices/cart-slice";
import { addToWishlist } from "../../store/slices/wishlist-slice";
import { sanitizeHtml } from "../../helpers/sanitize-html";

/* Marketing copy — matches the free-delivery note used in the header. */
const FREE_DELIVERY_OVER = 30;

const Stars = ({ value }) => (
  <span className="c4pdp__stars">
    <span aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= value ? "is-on" : ""}>
          ★
        </span>
      ))}
    </span>
    <span className="sr-only">{value} out of 5 stars</span>
  </span>
);

/*
 * Purchase panel: title, rating, price, variations, quantity and the
 * add-to-cart / checkout actions.
 *
 * All pricing, stock, variation and cart behaviour is carried over
 * unchanged from the previous panel — only the presentation is new.
 */
const ProductPurchasePanel = ({
  product,
  currency,
  discountedPrice,
  finalProductPrice,
  finalDiscountedPrice,
  cartItems,
  wishlistItem,
  productVariation,
  colorVariation,
  onVariationClick,
  onColorClick,
  reviewCount,
  onSeeReviews,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [selectedVariationId, setSelectedVariationId] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantityCount, setQuantityCount] = useState(1);

  const [selectedProductColor] = useState(
    product.variation ? product.variation[0].color : ""
  );
  const [selectedProductSize] = useState(
    product.variation ? product.variation[0].size[0].name : ""
  );
  const [productStock] = useState(
    product.variation ? product.variation[0].size[0].stock : product.stock
  );

  const productCartQty = getProductCartQuantity(
    cartItems,
    product,
    selectedProductColor,
    selectedProductSize
  );

  const selectedVariation = productVariation?.find(
    (variation) => variation._id === selectedVariationId
  );

  const inStock = productStock && productStock > 0;
  const maxQty = Math.max((productStock || 0) - productCartQty, 1);

  const variationLabel = productVariation?.some(
    (variation) =>
      variation.variationType === "quantity" ||
      variation.variationType === null ||
      variation.variationType === undefined
  )
    ? "Product Variation (Item quantity)"
    : "Product Variation (Item name)";

  const handleAddToCart = () =>
    dispatch(
      addToCart({
        ...product,
        quantity: quantityCount,
        selectedVariation: selectedVariation || null,
      })
    );

  return (
    <div className="c4pdp__panel">
      <h1 className="c4pdp__title">{product.name}</h1>

      <div className="c4pdp__rating">
        <Stars value={Number(product.rating) || 0} />
        {reviewCount > 0 ? (
          <button type="button" className="c4pdp__reviews-link" onClick={onSeeReviews}>
            {reviewCount} {reviewCount === 1 ? "review" : "reviews"}
          </button>
        ) : (
          <span className="c4pdp__reviews-none">No reviews yet</span>
        )}
      </div>

      <div className="c4pdp__price">
        {selectedVariation ? (
          <span className="c4pdp__price-now">
            {currency.currencySymbol}
            {selectedVariation.price.basePrice}
          </span>
        ) : discountedPrice !== null ? (
          <Fragment>
            <span className="c4pdp__price-now">
              {currency.currencySymbol}
              {finalDiscountedPrice}
            </span>
            <span className="c4pdp__price-old">
              {currency.currencySymbol}
              {finalProductPrice}
            </span>
            {product.discount ? (
              <span className="c4pdp__price-off">-{product.discount}%</span>
            ) : null}
          </Fragment>
        ) : (
          <span className="c4pdp__price-now">
            {currency.currencySymbol}
            {finalProductPrice}
          </span>
        )}
      </div>

      {productVariation && productVariation.length > 0 ? (
        <div className="c4pdp__option">
          <h2 className="c4pdp__option-title">{variationLabel}</h2>
          <div className="c4pdp__chips">
            {productVariation.map((variation) => (
              <button
                type="button"
                key={variation._id}
                className={
                  selectedVariationId === variation._id
                    ? "c4pdp__chip c4pdp__chip--active"
                    : "c4pdp__chip"
                }
                aria-pressed={selectedVariationId === variation._id}
                onClick={() => {
                  const next =
                    selectedVariationId === variation._id ? null : variation._id;
                  setSelectedVariationId(next);
                  onVariationClick(next ? variation.mainImage : null);
                }}
              >
                {variation.name}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {colorVariation && colorVariation.length > 0 ? (
        <div className="c4pdp__option">
          <h2 className="c4pdp__option-title">Colour</h2>
          <div className="c4pdp__chips">
            {colorVariation.map((color) => (
              <button
                type="button"
                key={color._id}
                className={
                  selectedColor === color._id
                    ? "c4pdp__chip c4pdp__chip--active"
                    : "c4pdp__chip"
                }
                aria-pressed={selectedColor === color._id}
                onClick={() => {
                  const next = selectedColor === color._id ? null : color._id;
                  setSelectedColor(next);
                  onColorClick(next ? color.mainImage : null);
                }}
              >
                {color.colorName}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {product.affiliateLink ? (
        <div className="c4pdp__actions">
          <a
            className="c4pdp__btn c4pdp__btn--primary"
            href={product.affiliateLink}
            rel="noopener noreferrer"
            target="_blank"
          >
            Buy now
          </a>
        </div>
      ) : (
        <Fragment>
          <div className="c4pdp__qty">
            <span className="c4pdp__qty-label" id="c4pdp-qty-label">
              Quantity
            </span>
            <div className="c4pdp__stepper">
              <button
                type="button"
                onClick={() => setQuantityCount((q) => Math.max(q - 1, 1))}
                disabled={quantityCount <= 1}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <input
                type="text"
                inputMode="numeric"
                value={quantityCount}
                readOnly
                aria-labelledby="c4pdp-qty-label"
              />
              <button
                type="button"
                onClick={() =>
                  setQuantityCount((q) => (q < maxQty ? q + 1 : q))
                }
                disabled={quantityCount >= maxQty}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            {inStock ? (
              <span className="c4pdp__stock">In stock</span>
            ) : (
              <span className="c4pdp__stock c4pdp__stock--out">Out of stock</span>
            )}
          </div>

          {product.shortDescription ? (
            <div
              className="c4pdp__summary"
              dangerouslySetInnerHTML={{ __html: sanitizeHtml(product.shortDescription) }}
            />
          ) : null}

          <div className="c4pdp__actions">
            <button
              type="button"
              className="c4pdp__btn c4pdp__btn--primary"
              onClick={handleAddToCart}
              disabled={!inStock || productCartQty >= productStock}
            >
              <svg width="17" height="17" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M5 14a1 1 0 1 1 0-2 1 1 0 0 1 0 2m7 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2" />
              </svg>
              {inStock ? "Add to cart" : "Out of Stock"}
            </button>

            <button
              type="button"
              className="c4pdp__btn c4pdp__btn--ghost"
              onClick={() => navigate(`/checkout/${product._id}/${quantityCount}`)}
              disabled={!inStock}
            >
              Checkout Now
            </button>

            <button
              type="button"
              className={
                wishlistItem !== undefined
                  ? "c4pdp__wish c4pdp__wish--active"
                  : "c4pdp__wish"
              }
              disabled={wishlistItem !== undefined}
              title={
                wishlistItem !== undefined ? "Added to wishlist" : "Add to wishlist"
              }
              aria-label={
                wishlistItem !== undefined ? "Added to wishlist" : "Add to wishlist"
              }
              onClick={() => dispatch(addToWishlist(product))}
            >
              <i className="pe-7s-like" />
            </button>
          </div>
        </Fragment>
      )}

      <p className="c4pdp__delivery">
        <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M0 3.5A1.5 1.5 0 0 1 1.5 2h7A1.5 1.5 0 0 1 10 3.5V5h1.02a1.5 1.5 0 0 1 1.17.563l1.481 1.85a1.5 1.5 0 0 1 .329.938V10.5a1.5 1.5 0 0 1-1.5 1.5H12a2 2 0 1 1-4 0H6a2 2 0 1 1-3.998-.085A1.5 1.5 0 0 1 0 10.5zM12 10h1.5a.5.5 0 0 0 .5-.5V8.35a.5.5 0 0 0-.11-.312l-1.48-1.85A.5.5 0 0 0 12.02 6H12zM4 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2m6 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2" />
        </svg>
        Free delivery on orders over{" "}
        <strong>
          {currency.currencySymbol}
          {(FREE_DELIVERY_OVER * currency.currencyRate).toFixed(2)}
        </strong>
      </p>
    </div>
  );
};

export default ProductPurchasePanel;
