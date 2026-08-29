import React from "react";
import { Link } from "react-router-dom";

const IMG = process.env.PUBLIC_URL + "/assets/img/home/hero-products.png";
const LEAF = process.env.PUBLIC_URL + "/assets/img/banner/leaf.png";

/*
 * Shop page hero. Static marketing copy — no backend data involved.
 * `onShopNow` scrolls to the product grid when provided.
 */
const ShopHero = ({ onShopNow }) => (
  <section className="c4shop__hero" aria-labelledby="c4shop-hero-title">
    <img className="c4shop__hero-leaf c4shop__hero-leaf--left" src={LEAF} alt="" aria-hidden="true" />
    <img className="c4shop__hero-leaf c4shop__hero-leaf--right" src={LEAF} alt="" aria-hidden="true" />

    <div className="c4shop__hero-content">
      <h1 className="c4shop__hero-title" id="c4shop-hero-title">
        Shop Sustainable, Live Better
      </h1>
      <p className="c4shop__hero-subtitle">Explore Eco-Friendly Products</p>
      <p className="c4shop__hero-text">
        Handpicked sustainable products for a greener tomorrow.
        <br />
        Good for you, good for the planet.
      </p>
      {onShopNow ? (
        <button type="button" className="c4shop__hero-btn" onClick={onShopNow}>
          Shop Now
        </button>
      ) : (
        <Link
          className="c4shop__hero-btn"
          to={process.env.PUBLIC_URL + "/shop-grid-standard"}
        >
          Shop Now
        </Link>
      )}
    </div>

    <div className="c4shop__hero-media">
      <img src={IMG} alt="A selection of Cey4Hub handmade eco-friendly products" />
    </div>
  </section>
);

export default ShopHero;
