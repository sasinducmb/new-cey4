import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import ProductCard from "./ProductCard";

const START = 15; // continues after New Arrivals (0-10) and Most Popular (10-15)
const COUNT = 10; // two rows of five

const MoreToLove = () => {
  const products = useSelector((state) => state.product.products);

  // Next 10 products, in the order the API returns them.
  const items = useMemo(() => {
    const list = Array.isArray(products) ? products : [];
    return list.slice(START, START + COUNT);
  }, [products]);

  if (!items.length) return null;

  return (
    <div className="c4home">
      <div className="c4wide">
        <section className="c4mtl" aria-labelledby="c4mtl-heading">
          <h2 className="c4mtl__heading" id="c4mtl-heading">
            More to Love
          </h2>
          <div className="c4na__grid">
            {items.map((product) => (
              <ProductCard key={product._id} product={product} badge={null} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default MoreToLove;
