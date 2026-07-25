import React from "react";
import { Link } from "react-router-dom";

const IMG = process.env.PUBLIC_URL + "/assets/img/home/";
const SHOP = process.env.PUBLIC_URL + "/shop-grid-standard";

const CATEGORIES = [
  { name: "Clay Products", img: "cat-clay.png" },
  { name: "Coir Products", img: "cat-coir.png" },
  { name: "Hand Prints", img: "cat-handprints.png" },
  { name: "Ornaments", img: "cat-ornaments.png" },
  { name: "Wooden Products", img: "cat-wooden.png" },
  { name: "Crochet Handbags", img: "cat-crochet.png" },
];

/* Static promo highlights — marketing content, not backend-driven. */
const PROMO_PRODUCTS = [
  { img: "prod-tote.png", price: "£18.99", old: "£25.99", rating: "4.7", sold: "600+ sold" },
  { img: "prod-rabbits.png", price: "£17.99", old: "£23.99", rating: "4.8", sold: "700+ sold" },
  { img: "prod-brush.png", price: "£8.99", old: "£12.99", rating: "4.8", sold: "900+ sold" },
];

const ShopByCategory = () => {
  return (
    <div className="c4home">
      <div className="c4wide">
        <section className="c4cat" aria-labelledby="c4cat-heading">
          <h2 className="c4cat__heading" id="c4cat-heading">
            Shop by Category
          </h2>

          <div className="c4cat__layout">
            {/* Promo card */}
            <div
              className="c4promo"
              style={{ backgroundImage: `url(${IMG}promo-woman.png)` }}
            >
              <div className="c4promo__head">
                <h3 className="c4promo__title">
                  Created Sustainable Living With Our Best Products
                </h3>
                <Link className="c4promo__btn" to={SHOP}>
                  Discover our Collection
                </Link>
              </div>

              <div className="c4promo__products">
                {PROMO_PRODUCTS.map((p) => (
                  <Link className="c4pcard" to={SHOP} key={p.img}>
                    <span className="c4pcard__img">
                      <img src={IMG + p.img} alt="" />
                    </span>
                    <span className="c4pcard__body">
                      <span className="c4pcard__price">
                        {p.price}
                        <span className="c4pcard__old">{p.old}</span>
                      </span>
                      <span className="c4pcard__meta">
                        <span className="c4pcard__star">★</span>
                        {p.rating} · {p.sold}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Category tiles */}
            <div className="c4cat__grid">
              {CATEGORIES.map((cat, i) => (
                <Link
                  className={`c4tile${i === 0 ? " is-active" : ""}`}
                  to={SHOP}
                  key={cat.name}
                >
                  <span className="c4tile__name">{cat.name}</span>
                  <span className="c4tile__img">
                    <img src={IMG + cat.img} alt={cat.name} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ShopByCategory;
