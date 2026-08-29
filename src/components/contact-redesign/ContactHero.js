/*
 * Contact hero band.
 *
 * The supplied artwork (contact.png) is a wide composition with a flat lime
 * field across the top and the product cluster running along the bottom
 * edge. It is painted as a background anchored to the bottom so the products
 * always stay whole and the crop eats into the empty field instead — which
 * keeps the headline area clear at every viewport width. The headline is
 * live text rather than baked into the image, so it stays selectable,
 * translatable and readable to screen readers.
 */
const HERO_IMG =
  process.env.PUBLIC_URL + "/assets/img/contact/contact-hero.jpg";

const ContactHero = () => (
  <section
    className="c4con__hero"
    aria-labelledby="c4con-hero-heading"
    style={{ backgroundImage: `url(${HERO_IMG})` }}
  >
    <div className="c4con__hero-body">
      <h1 className="c4con__hero-title" id="c4con-hero-heading">
        Connect with Us
      </h1>
      <p className="c4con__hero-text">
        Have a question about our sustainable goods, looking for custom
        sourcing, or just want to chat about eco-friendly living? We&rsquo;re
        always here to listen. Drop us a line and let&rsquo;s craft a greener
        future together.
      </p>
    </div>
  </section>
);

export default ContactHero;
