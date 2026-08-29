import SectionHeading from "./SectionHeading";

/*
 * "Benefits of Shopping with Us" — five reassurance cards.
 * Line icons are inline SVG so they inherit the accent colour and stay
 * crisp at any size, rather than shipping five more raster assets.
 */
const BENEFITS = [
  {
    title: "Fast Delivery",
    text: "Fast & reliable international delivery",
    icon: (
      <>
        <path d="M1 3h13v13H1zM14 8h4l3 3v5h-7" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="17.5" cy="18.5" r="2.5" />
      </>
    ),
  },
  {
    title: "Secure Payments",
    text: "100% secure online payments",
    icon: (
      <>
        <path d="M12 2 4 5.5v6c0 4.6 3.4 8.9 8 10 4.6-1.1 8-5.4 8-10v-6z" />
        <path d="m9 11.8 2.1 2.1L15.5 9.5" />
      </>
    ),
  },
  {
    title: "Genuine Products",
    text: "Responsibly sourced products you can trust",
    icon: (
      <>
        <circle cx="12" cy="9" r="6" />
        <path d="m8.2 14.3-1.4 7 5.2-2.6 5.2 2.6-1.4-7" />
        <path d="m12 6 1 2 2.2.3-1.6 1.5.4 2.2L12 11l-2 1 .4-2.2L8.8 8.3 11 8z" />
      </>
    ),
  },
  {
    title: "Easy Returns",
    text: "Hassle-free returns within 30 days",
    icon: (
      <>
        <path d="M21 12a9 9 0 1 1-3-6.7" />
        <path d="M21 4v5h-5" />
      </>
    ),
  },
  {
    title: "Customer Support",
    text: "Friendly support 24/7",
    icon: (
      <>
        <path d="M4 13a8 8 0 0 1 16 0" />
        <path d="M3 14.5A1.5 1.5 0 0 1 4.5 13H6v6H4.5A1.5 1.5 0 0 1 3 17.5zM21 14.5a1.5 1.5 0 0 0-1.5-1.5H18v6h1.5a1.5 1.5 0 0 0 1.5-1.5z" />
      </>
    ),
  },
];

const BenefitsSection = () => (
  <section className="c4con__benefits c4wide" aria-labelledby="c4con-benefits-heading">
    <SectionHeading
      eyebrow="Why choose us"
      lead="Benefits of"
      accent="Shopping with Us"
      id="c4con-benefits-heading"
    />

    <ul className="c4con__benefit-grid">
      {BENEFITS.map((benefit) => (
        <li className="c4con__benefit" key={benefit.title}>
          <span className="c4con__benefit-icon">
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {benefit.icon}
            </svg>
          </span>
          <h3 className="c4con__benefit-title">{benefit.title}</h3>
          <p className="c4con__benefit-text">{benefit.text}</p>
        </li>
      ))}
    </ul>
  </section>
);

export default BenefitsSection;
