import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import ProductCard from "../newdesign/ProductCard";

const LIMIT = 7;

/*
 * Related products, taken from the catalogue already in the store —
 * no extra request.
 *
 * `product` (detail page) prefers the same category first.
 * `excludeIds` (cart / wishlist) hides items the user already has.
 */
const YouMayAlsoLike = ({ product, excludeIds = [], limit = LIMIT }) => {
  const products = useSelector((state) => state.product.products);

  const related = useMemo(() => {
    const list = Array.isArray(products) ? products : [];
    const skip = new Set([...excludeIds, product?._id].filter(Boolean));
    const others = list.filter((item) => !skip.has(item._id));

    if (!product) return others.slice(0, limit);

    const sameCategory = others.filter((item) => item.category === product.category);
    const rest = others.filter((item) => item.category !== product.category);
    return [...sameCategory, ...rest].slice(0, limit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products, product?._id, product?.category, excludeIds.join(","), limit]);

  if (!related.length) return null;

  return (
    <section className="c4pdp__related" aria-labelledby="c4pdp-related-heading">
      <h2 className="c4pdp__related-heading" id="c4pdp-related-heading">
        You May Also Like
      </h2>
      <div className="c4pdp__related-grid">
        {related.map((item) => (
          <ProductCard key={item._id} product={item} badge={null} />
        ))}
      </div>
    </section>
  );
};

export default YouMayAlsoLike;
