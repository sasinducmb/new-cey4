import SectionHeading from "./SectionHeading";

/* The four icons already ship with the site and are reused unchanged. */
const REASONS = [
  {
    icon: "choose-1.png",
    title: "Sustainable Products",
    text: "Explore our carefully curated selection of sustainable products, each designed to reduce your carbon footprint.",
  },
  {
    icon: "choose-2.png",
    title: "Eco-Friendly Choices",
    text: "Make responsible choices with products that support ethical sourcing and environmentally conscious manufacturing.",
  },
  {
    icon: "choose-3.png",
    title: "High-Quality Selection",
    text: "Discover durable and reliable products that combine exceptional quality with long-lasting performance.",
  },
  {
    icon: "choose-4.png",
    title: "Sustainable Packaging",
    text: "Our sustainable packaging ensures that your orders arrive safely while minimizing their impact on the planet.",
  },
];

const WhyChooseUs = () => (
  <section
    className="c4abt__why c4wide"
    aria-labelledby="c4abt-why-heading"
  >
    <SectionHeading
      eyebrow="Our Commitment"
      lead="Why"
      accent="Choose Us"
      id="c4abt-why-heading"
    />

    <ul className="c4abt__reasons">
      {REASONS.map((reason) => (
        <li className="c4abt__reason" key={reason.title}>
          <span className="c4abt__reason-icon">
            <img
              src={`${process.env.PUBLIC_URL}/assets/img/banner/${reason.icon}`}
              alt=""
              loading="lazy"
            />
          </span>
          <h3 className="c4abt__reason-title">{reason.title}</h3>
          <p className="c4abt__reason-text">{reason.text}</p>
        </li>
      ))}
    </ul>
  </section>
);

export default WhyChooseUs;
