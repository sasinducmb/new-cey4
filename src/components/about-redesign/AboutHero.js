const PRODUCTS = process.env.PUBLIC_URL + "/assets/img/about/eco-products.png";

/*
 * Hero band. The reference uses a single wide product photograph that
 * wasn't supplied, so the composition is rebuilt from the product cluster
 * that was: one copy either side of the headline on the same sand wash.
 * Dropping the original photograph in means replacing this block's
 * background image and hiding .c4abt__hero-art.
 */
const AboutHero = () => (
  <section className="c4abt__hero" aria-labelledby="c4abt-hero-heading">
    <img
      className="c4abt__hero-art c4abt__hero-art--left"
      src={PRODUCTS}
      alt=""
      aria-hidden="true"
    />
    <img
      className="c4abt__hero-art c4abt__hero-art--right"
      src={PRODUCTS}
      alt=""
      aria-hidden="true"
    />

    <div className="c4abt__hero-body">
      <h1 className="c4abt__hero-title" id="c4abt-hero-heading">
        Sustainable Living
        <span>Starts Here</span>
      </h1>
      <p className="c4abt__hero-text">
        Your trusted destination for eco-friendly, ethically sourced products
        that care for the planet as much as you do.
      </p>
      <a className="c4abt__cta" href="#c4abt-story">
        Discover our Story
      </a>
    </div>
  </section>
);

export default AboutHero;
