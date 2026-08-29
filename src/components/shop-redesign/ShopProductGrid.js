import React from "react";
import ProductCard from "../newdesign/ProductCard";

/*
 * Product grid for the shop page.
 * Reuses the shared home ProductCard so a product looks identical
 * everywhere, and keeps the same `/client/products` field mapping.
 */
const Skeletons = ({ count }) => (
  <>
    {Array.from({ length: count }, (_, i) => (
      <div className="c4shop__skeleton" key={i} aria-hidden="true">
        <span className="c4shop__skeleton-media" />
        <span className="c4shop__skeleton-line" />
        <span className="c4shop__skeleton-line c4shop__skeleton-line--short" />
      </div>
    ))}
  </>
);

const ShopProductGrid = ({ products, loading, perPage = 20, onClearAll }) => {
  if (loading) {
    return (
      <div className="c4na__grid c4shop__grid">
        <Skeletons count={Math.min(perPage, 8)} />
      </div>
    );
  }

  if (!products.length) {
    return (
      <div className="c4shop__empty">
        <h3>No products found</h3>
        <p>Try a different category, material or price range.</p>
        {onClearAll ? (
          <button type="button" className="c4shop__empty-btn" onClick={onClearAll}>
            Clear all filters
          </button>
        ) : null}
      </div>
    );
  }

  return (
    <div className="c4na__grid c4shop__grid">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} badge={product.new ? "NEW" : null} />
      ))}
    </div>
  );
};

export default ShopProductGrid;
