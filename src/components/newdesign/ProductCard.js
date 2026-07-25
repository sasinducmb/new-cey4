import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { getDiscountPrice } from "../../helpers/product";
import { addToCart } from "../../store/slices/cart-slice";

/*
 * Shared home product card (used by New Arrivals & Most Popular).
 * Maps a backend product straight from the /client/products response.
 * `badge` is the corner label text; its colour comes from the section
 * context (green NEW by default, orange BEST SELLER inside .c4mp).
 */
const ProductCard = ({ product, badge = "NEW" }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currency = useSelector((state) => state.currency);

  const link = `${process.env.PUBLIC_URL}/product/${product._id}`;
  const basePrice = product?.price?.basePrice ?? 0;
  const discounted = getDiscountPrice(basePrice, product.discount);
  const price = ((discounted ?? basePrice) * currency.currencyRate).toFixed(2);
  const oldPrice = (basePrice * currency.currencyRate).toFixed(2);

  // Same add-to-cart rules used across the app.
  const addOrSelect = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.variation && product.variation.length >= 1) {
      navigate(link);
      return false;
    }
    if (product.affiliateLink) {
      window.open(product.affiliateLink, "_blank", "noopener");
      return false;
    }
    dispatch(addToCart(product)); // cart slice shows its own toast
    return true;
  };

  const buyNow = (e) => {
    if (addOrSelect(e)) navigate(process.env.PUBLIC_URL + "/checkout");
  };

  return (
    <div className="c4na__card">
      <div className="c4na__media">
        {badge ? <span className="c4na__badge">{badge}</span> : null}
        <Link to={link}>
          <img
            src={product.mainImage || "/placeholder.png"}
            alt={product.name || "Product"}
            loading="lazy"
          />
        </Link>
        <button
          type="button"
          className="c4na__cart"
          aria-label="Add to cart"
          title="Add to cart"
          onClick={addOrSelect}
        >
          <i className="pe-7s-cart" />
        </button>
        <button type="button" className="c4na__buy" onClick={buyNow}>
          Buy Now
        </button>
      </div>

      <div className="c4na__body">
        <Link className="c4na__name" to={link} title={product.name}>
          {product.name}
        </Link>
        <div className="c4na__price">
          {currency.currencySymbol}
          {price}
          {discounted != null && (
            <span className="c4na__old">
              {currency.currencySymbol}
              {oldPrice}
            </span>
          )}
        </div>
        {(product.rating || product.saleCount) && (
          <div className="c4na__meta">
            {product.rating ? (
              <>
                <span className="c4na__star">★</span>
                {product.rating}
              </>
            ) : null}
            {product.saleCount ? (
              <span>
                {product.rating ? " · " : ""}
                {product.saleCount}+ sold
              </span>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
