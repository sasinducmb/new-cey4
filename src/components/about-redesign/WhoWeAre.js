import SectionHeading from "./SectionHeading";

const SEEDLING = process.env.PUBLIC_URL + "/assets/img/about/seedling.png";

const WhoWeAre = () => (
  <section
    className="c4abt__who c4wide"
    id="c4abt-story"
    aria-labelledby="c4abt-who-heading"
  >
    <div className="c4abt__who-media">
      <img src={SEEDLING} alt="A seedling held in cupped hands" />
    </div>

    <div className="c4abt__who-body">
      <SectionHeading
        eyebrow="Who We Are"
        lead="A marketplace built for"
        accent="Conscious Choices"
        align="start"
        id="c4abt-who-heading"
      />

      <p>
        Whether you are looking for sustainable home essentials, handcrafted
        decor, reusable alternatives, or environmentally conscious lifestyle
        products, Cey4Hub is your trusted destination for making choices that
        benefit both people and the planet. We are a sustainability-focused
        marketplace dedicated to bringing eco-friendly, ethically sourced
        responsible products to consumers who want to live more consciously.
      </p>

      <p>
        Founded with a passion for protecting nature and promoting responsible
        consumption, Cey4Hub carefully curates products made from natural,
        renewable, and sustainable materials such as coconut shell, bamboo,
        cane, rattan, clay, and other eco-friendly resources.
      </p>
    </div>
  </section>
);

export default WhoWeAre;
