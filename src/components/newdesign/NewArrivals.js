import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";

const SHOP = process.env.PUBLIC_URL + "/shop-grid-standard";
const LIMIT = 10; // two rows of five

const NewArrivals = () => {
  const products = useSelector((state) => state.product.products);

  // First 10 products, in the order the API returns them.
  const items = useMemo(() => {
    const list = Array.isArray(products) ? products : [];
    return list.slice(0, LIMIT);
  }, [products]);

  if (!items.length) return null;

  return (
    <div className="c4home">
      <div className="c4wide">
        <section className="c4na" aria-labelledby="c4na-heading">
          <div className="c4na__head">
            <h2 className="c4na__title" id="c4na-heading">
              New Arrivals <span className="c4na__tag">NEW</span>
            </h2>
            <Link className="c4na__viewall" to={SHOP}>
              View All
            </Link>
          </div>

          <div className="c4na__grid">
            {items.map((product) => (
              <ProductCard key={product._id} product={product} badge="NEW" />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default NewArrivals;
