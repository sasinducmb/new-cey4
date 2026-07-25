import React from "react";
import { Link } from "react-router-dom";

const IMG = process.env.PUBLIC_URL + "/assets/img/home/";
const LOGO = process.env.PUBLIC_URL + "/assets/img/logo/navlogo.png";
const SHOP = process.env.PUBLIC_URL + "/shop-grid-standard";

const FEATURES = ["Natural & Renewable", "Ethically Handmade", "Conscious Packaging"];

const STATS = [
  { num: "5000+", label: "Certified Ethical Products" },
  { num: "500+", label: "Artisan Builders" },
  { num: "2000+", label: "Customers" },
  { num: "10+", label: "Core Earth Elements" },
];

/* Static promo products — marketing content, not backend-driven. */
const BULK = [
  { img: "bulk-1.png", price: "£18.99", old: "£20.24" },
  { img: "bulk-2.png", price: "£17.99", old: "£19.99" },
  { img: "bulk-3.png", price: "£29.99", old: "£32.75" },
];
const PREMIUM = [
  { img: "prem-1.png", price: "£41.99", old: "£42.75" },
  { img: "prem-2.png", price: "£43.99", old: "£45.75" },
  { img: "prem-3.png", price: "£39.59", old: "£41.89" },
];

const ProductRow = ({ items }) =>
  items.map((p) => (
    <Link className="c4bp" to={SHOP} key={p.img}>
      <span className="c4bp__img">
        <img src={IMG + p.img} alt="" />
      </span>
      <span className="c4bp__price">{p.price}</span>
      <span className="c4bp__old">{p.old}</span>
    </Link>
  ));

const StatsBanner = () => {
  return (
    <div className="c4home">
      <div className="c4wide">
        <section className="c4stats">
          <div
            className="c4stats__banner"
            style={{ backgroundImage: `url(${IMG}stats-bg.png)` }}
          >
            {/* Top: brand + features / stats */}
            <div className="c4stats__top">
              <div className="c4stats__brand">
                <img className="c4stats__logo" src={LOGO} alt="CEY4HUB" />
                <div className="c4stats__features">
                  {FEATURES.map((f) => (
                    <span className="c4stats__feature" key={f}>
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              <div className="c4stats__grid">
                {STATS.map((s) => (
                  <div key={s.label}>
                    <div className="c4stat__num">{s.num}</div>
                    <div className="c4stat__label">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bulk / Premium cards */}
            <div className="c4stats__cards">
              <div className="c4bpcard">
                <h3 className="c4bpcard__title">Bulk Business Supply</h3>
                <div className="c4bpcard__row">
                  <ProductRow items={BULK} />
                </div>
              </div>
              <div className="c4bpcard">
                <h3 className="c4bpcard__title">Premium Eco-Upgrades</h3>
                <div className="c4bpcard__row">
                  <ProductRow items={PREMIUM} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default StatsBanner;
