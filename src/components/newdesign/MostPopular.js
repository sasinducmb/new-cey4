import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";

const SHOP = process.env.PUBLIC_URL + "/shop-grid-standard";
const START = 10; // continues after the 10 New Arrivals
const COUNT = 5;

const MostPopular = () => {
  const products = useSelector((state) => state.product.products);

  // Next 5 products, in the order the API returns them.
  const items = useMemo(() => {
    const list = Array.isArray(products) ? products : [];
    return list.slice(START, START + COUNT);
  }, [products]);

  if (!items.length) return null;

  return (
    <div className="c4home">
      <div className="c4wide">
        <section className="c4mp" aria-labelledby="c4mp-heading">
          <div className="c4mp__banner">
            <div className="c4mp__head">
              <h2 className="c4mp__title" id="c4mp-heading">
                Most Popular <span aria-hidden="true">🔥</span>
              </h2>
              <Link className="c4mp__viewall" to={SHOP}>
                View All
              </Link>
            </div>

            <div className="c4mp__grid">
              {items.map((product) => (
                <ProductCard key={product._id} product={product} badge="BEST SELLER" />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MostPopular;
