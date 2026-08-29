import SectionHeading from "./SectionHeading";

const PRODUCTS = process.env.PUBLIC_URL + "/assets/img/about/eco-products.png";
const LEAF = process.env.PUBLIC_URL + "/assets/img/about/leaf.png";

const TargetIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="12" cy="12" r="1.3" fill="currentColor" />
  </svg>
);

const LeafIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M20 4c0 9-5.5 13-11 13a5 5 0 0 1-5-5C4 7.5 10 4 20 4z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M4 20c2-6 6-9 12-11"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const SproutIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 21v-8M12 13C12 9 9 6 5 6c0 4 3 7 7 7zM12 13c0-3.3 2.7-6 6-6 0 3.3-2.7 6-6 6z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PILLARS = [
  {
    key: "vision",
    side: "left",
    icon: <TargetIcon />,
    title: "Our Vision",
    text: "We envision a future where sustainable consumerism is the standard, and every purchase contributes to a healthier planet. Our retail arm Cey4Hub aims to be the go-to destination for individuals seeking high-quality, eco-friendly goods, fostering a community that celebrates responsible living and champions innovation in sustainable practices.",
  },
  {
    key: "impact",
    side: "right",
    icon: <LeafIcon />,
    title: "Make an Impact",
    text: "Every product we offer is carefully selected to reflect our commitment to a cleaner, greener and more conscious world. Cey4Hub is dedicated to fostering a community that celebrates responsible living.",
  },
  {
    key: "future",
    side: "right",
    icon: <SproutIcon />,
    title: "A Greener Future",
    text: "Our mission is to empower consumers to make informed choices by providing an ethically sourced selection of eco-friendly products that prioritize sustainability, ethical sourcing, and minimal environmental impact. We are dedicated to fostering a conscious consumer culture that values the health of our planet and communities.",
  },
];

/*
 * Three pillars around the product cluster. The connector lines that link
 * each card back to the centre are decorative, so they are drawn in CSS
 * and hidden once the layout stacks.
 */
const PillarsSection = () => (
  <section className="c4abt__pillars" aria-labelledby="c4abt-pillars-heading">
    <img className="c4abt__leaf" src={LEAF} alt="" aria-hidden="true" />
    <span className="c4abt__blocks c4abt__blocks--tr" aria-hidden="true" />
    <span className="c4abt__blocks c4abt__blocks--bl" aria-hidden="true" />

    <div className="c4wide">
      <SectionHeading
        eyebrow="What Drives Us"
        lead="Three pillars of"
        accent="Everything We Do"
        id="c4abt-pillars-heading"
      />

      <div className="c4abt__pillars-grid">
        {PILLARS.filter((p) => p.side === "left").map((pillar) => (
          <article
            className={`c4abt__pillar c4abt__pillar--${pillar.key}`}
            key={pillar.key}
          >
            <h3 className="c4abt__pillar-title">
              <span className="c4abt__pillar-icon">{pillar.icon}</span>
              {pillar.title}
            </h3>
            <p className="c4abt__pillar-text">{pillar.text}</p>
          </article>
        ))}

        <div className="c4abt__pillars-media">
          <img src={PRODUCTS} alt="A selection of Cey4Hub eco-friendly products" />
        </div>

        {PILLARS.filter((p) => p.side === "right").map((pillar) => (
          <article
            className={`c4abt__pillar c4abt__pillar--${pillar.key}`}
            key={pillar.key}
          >
            <h3 className="c4abt__pillar-title">
              <span className="c4abt__pillar-icon">{pillar.icon}</span>
              {pillar.title}
            </h3>
            <p className="c4abt__pillar-text">{pillar.text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default PillarsSection;
