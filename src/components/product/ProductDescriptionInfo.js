import PropTypes from "prop-types";
import React, { Fragment, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { getProductCartQuantity } from "../../helpers/product";
import Rating from "./sub-components/ProductRating";
import { addToCart } from "../../store/slices/cart-slice";
import { addToWishlist } from "../../store/slices/wishlist-slice";
import { addToCompare } from "../../store/slices/compare-slice";
import { sanitizeHtml } from "../../helpers/sanitize-html";

const ProductDescriptionInfo = ({
  product,
  discountedPrice,
  currency,
  finalDiscountedPrice,
  finalProductPrice,
  cartItems,
  wishlistItem,
  compareItem,
  productVariation,
  onVariationClick,
  onColorClick,
  colorVariation,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [selectedVariationId, setSelectedVariationId] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);

  const handleVariationChange = (variationId) => {
    setSelectedVariationId(variationId);
  };
  const handleColorChange = (color) => {
    setSelectedColor(color);
  };
  const handleResetColor = () => {
    setSelectedColor(null); // Reset color selection
  };
  const handleResetSelection = () => {
    setSelectedVariationId(null); // Reset selection
  };

  const [selectedProductColor, setSelectedProductColor] = useState(
    product.variation ? product.variation[0].color : ""
  );
  const [selectedProductSize, setSelectedProductSize] = useState(
    product.variation ? product.variation[0].size[0].name : ""
  );
  const [productStock, setProductStock] = useState(
    product.variation ? product.variation[0].size[0].stock : product.stock
  );
  const [quantityCount, setQuantityCount] = useState(1);

  const productCartQty = getProductCartQuantity(
    cartItems,
    product,
    selectedProductColor,
    selectedProductSize
  );
  // console.log(productVariation);
  const selectedVariation = productVariation?.find(
    (variation) => variation._id === selectedVariationId
  );
  const selectedColorVariation = colorVariation?.find(
    (variation) => variation._id === selectedColor
  );

  // Update the price based on the selected variation
  return (
    <div className="product-details-content ml-70">
      <h2>{product.name}</h2>
      <div className="product-details-price">
        {selectedVariation ? (
          <Fragment>
            <div className="mt-1">
              <p className="text-danger" style={{ fontSize: "22px" }}>
                {currency.currencySymbol + selectedVariation.price.basePrice}
              </p>
            </div>
          </Fragment>
        ) : // Show main product price
        discountedPrice !== null ? (
          <Fragment>
            <span>{currency.currencySymbol + finalDiscountedPrice}</span>{" "}
            <span className="old">
              {currency.currencySymbol + finalProductPrice}
            </span>
          </Fragment>
        ) : (
          <span>{currency.currencySymbol + finalProductPrice}</span>
        )}
      </div>

      {productVariation && productVariation.length > 0 && (
        <>
          {productVariation.some(
            (variation) =>
              variation.variationType === "quantity" ||
              variation.variationType === null ||
              variation.variationType === undefined
          ) ? (
            <h5>Product Variation (Item quantity)</h5>
          ) : (
            <h5>Product Variation (Item name)</h5>
          )}
        </>
      )}
      <div className="d-flex flex-wrap gap-3">
        {productVariation && productVariation.length > 0 ? (
          productVariation.map((variation, index) => (
            <div
              key={index}
              className="variation-item d-flex flex-column align-items-center"
            >
              <input
                type="radio"
                id={`variation-${index}`}
                name="productVariation"
                value={variation.itemQty}
                checked={selectedVariationId === variation._id}
                onChange={() => handleVariationChange(variation._id)}
                onClick={() => onVariationClick(variation.mainImage)}
                style={{ cursor: "pointer", width: "40px", height: "40px" }}
              />
              <label
                htmlFor={`variation-${index}`}
                className="mt-2 text-center"
              >
                {variation.name}
              </label>
            </div>
          ))
        ) : (
          <p>No variations available.</p>
        )}
        {/* Reset Button */}
        {selectedVariationId && (
          <div className="mt-2 mb-3">
            <button
              onClick={() => {
                handleResetSelection();
                onVariationClick(null);
              }}
              style={{
                backgroundColor: "#f44336",
                color: "#fff",
                border: "none",
                padding: "0.5rem 1rem",
                borderRadius: "5px",
                cursor: "pointer",
                marginLeft: "20px",
              }}
            >
              Reset Selection
            </button>
          </div>
        )}
      </div>
      {colorVariation && colorVariation.length > 0 && (
        <div>
          <h5 className="mt-3">Color Variation</h5>
          <div className="d-flex gap-4 mt-2">
            {colorVariation.map((color) => (
              <div
                key={color._id}
                className="variation-item d-flex flex-column align-items-center"
              >
                <input
                  type="radio"
                  id={`variation-${color._id}`}
                  name="colorVariation"
                  value={color.colorName}
                  style={{ cursor: "pointer", width: "40px", height: "40px" }}
                  checked={selectedColor === color._id}
                  onChange={() => handleColorChange(color._id)}
                  onClick={() => onColorClick(color.mainImage)}
                />
                <label
                  htmlFor={`variation-${color._id}`}
                  className="mt-2 text-center"
                >
                  {color.colorName}
                </label>
              </div>
            ))}
          </div>
          {selectedColor && (
            <div className="mt-2 mb-3">
              <button
                onClick={() => {
                  handleResetColor();
                  onColorClick(null);
                }}
                style={{
                  backgroundColor: "#f44336",
                  color: "#fff",
                  border: "none",
                  padding: "0.5rem 1rem",
                  borderRadius: "5px",
                  cursor: "pointer",
                  marginLeft: "20px",
                }}
              >
                Reset Color
              </button>
            </div>
          )}
        </div>
      )}

      {product.rating && product.rating > 0 ? (
        <div className="pro-details-rating-wrap">
          <div className="pro-details-rating">
            <Rating ratingValue={product.rating} />
          </div>
        </div>
      ) : (
        ""
      )}
      <div className="pro-details-list">
        <p
          style={{ textAlign: "justify" }}
          dangerouslySetInnerHTML={{ __html: sanitizeHtml(product.shortDescription) }}
        ></p>
      </div>

      {product.affiliateLink ? (
        <div className="pro-details-quality">
          <div className="pro-details-cart btn-hover ml-0">
            <a
              href={product.affiliateLink}
              rel="noopener noreferrer"
              target="_blank"
            >
              u
            </a>
          </div>
        </div>
      ) : (
        <div className="pro-details-quality">
          <div className="cart-plus-minus">
            <button
              onClick={() =>
                setQuantityCount(quantityCount > 1 ? quantityCount - 1 : 1)
              }
              className="dec qtybutton"
            >
              -
            </button>
            <input
              className="cart-plus-minus-box"
              type="text"
              value={quantityCount}
              readOnly
            />
            <button
              onClick={() =>
                setQuantityCount(
                  quantityCount < productStock - productCartQty
                    ? quantityCount + 1
                    : quantityCount
                )
              }
              className="inc qtybutton"
            >
              +
            </button>
          </div>
          <div className="pro-details-cart btn-hover">
            {productStock && productStock > 0 ? (
              <button
                onClick={() =>
                  dispatch(
                    addToCart({
                      ...product,
                      quantity: quantityCount,
                      selectedVariation: selectedVariation || null,
                    })
                  )
                }
                disabled={productCartQty >= productStock}
                style={{ borderRadius: "15px" }}
              >
                {" "}
                Add To Cart{" "}
              </button>
            ) : (
              <button disabled>Out of Stock</button>
            )}
          </div>
          <div className="pro-details-cart btn-hover">
            {productStock && productStock > 0 ? (
              <button
                onClick={() =>
                  navigate(`/checkout/${product._id}/${quantityCount}`)
                }
                style={{ borderRadius: "15px" }}
              >
                Buy Now
              </button>
            ) : (
              <button disabled>Out of Stock</button>
            )}
          </div>
          <div className="pro-details-wishlist">
            <button
              className={wishlistItem !== undefined ? "active" : ""}
              disabled={wishlistItem !== undefined}
              title={
                wishlistItem !== undefined
                  ? "Added to wishlist"
                  : "Add to wishlist"
              }
              onClick={() => dispatch(addToWishlist(product))}
            >
              <i className="pe-7s-like" />
            </button>
          </div>
          {/* <div className="pro-details-compare">
            <button
              className={compareItem !== undefined ? "active" : ""}
              disabled={compareItem !== undefined}
              title={
                compareItem !== undefined
                  ? "Added to compare"
                  : "Add to compare"
              }
              onClick={() => dispatch(addToCompare(product))}
            >
              <i className="pe-7s-shuffle" />
            </button>
          </div> */}
        </div>
      )}
      {/* {product.category ? (
        <div className="pro-details-meta">
          <span>Categories :</span>
          <ul>
            {product.category.map((single, key) => {
              return (
                <li key={key}>
                  <Link to={process.env.PUBLIC_URL + "/shop-grid-standard"}>
                    {single}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : (
        ""
      )} */}
      {/* {product.tag ? (
        <div className="pro-details-meta">
          <span>Tags :</span>
          <ul>
            {product.tag.map((single, key) => {
              return (
                <li key={key}>
                  <Link to={process.env.PUBLIC_URL + "/shop-grid-standard"}>
                    {single}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : (
        ""
      )} */}

      {/* <div className="pro-details-social">
        <ul>
          <li>
            <a href="//facebook.com">
              <i className="fa fa-facebook" />
            </a>
          </li>
          <li>
            <a href="//dribbble.com">
              <i className="fa fa-dribbble" />
            </a>
          </li>
          <li>
            <a href="//pinterest.com">
              <i className="fa fa-pinterest-p" />
            </a>
          </li>
          <li>
            <a href="//twitter.com">
              <i className="fa fa-twitter" />
            </a>
          </li>
          <li>
            <a href="//linkedin.com">
              <i className="fa fa-linkedin" />
            </a>
          </li>
        </ul>
      </div> */}
    </div>
  );
};

ProductDescriptionInfo.propTypes = {
  cartItems: PropTypes.array,
  compareItem: PropTypes.shape({}),
  currency: PropTypes.shape({}),
  discountedPrice: PropTypes.number,
  finalDiscountedPrice: PropTypes.number,
  finalProductPrice: PropTypes.number,
  product: PropTypes.shape({}),
  wishlistItem: PropTypes.shape({}),
};

export default ProductDescriptionInfo;
