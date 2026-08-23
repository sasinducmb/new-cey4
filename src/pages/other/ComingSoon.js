import { Fragment } from "react";
import SEO from "../../components/seo";
import useCountdown from "../../hooks/use-countdown";

const LOGO = process.env.PUBLIC_URL + "/assets/img/logo/navlogo.png";

/* Launch date — 29 August, 00:00 local time. */
const LAUNCH_DATE = "2026-08-29T00:00:00";

const LAUNCH_LABEL = new Date(LAUNCH_DATE).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const CONTACT_LINKS = [
  {
    label: "info@ecogreeninternational.co.uk",
    href: "mailto:info@ecogreeninternational.co.uk",
    icon: (
      <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414zM0 4.697v7.104l5.803-3.558zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586zM16 11.801V4.697l-5.803 3.546z" />
    ),
  },
  {
    label: "+44(0)20 3371 178",
    href: "tel:+442033711782",
    icon: (
      <path d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z" />
    ),
  },
  {
    label: "+44(0)73 8639 1286",
    href: "https://wa.me/447386391286",
    external: true,
    icon: (
      <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232" />
    ),
  },
];

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    modifier: "fb",
    href: "https://web.facebook.com/profile.php?id=61569993566020",
    icon: (
      <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951" />
    ),
  },
  {
    label: "Instagram",
    modifier: "ig",
    href: "https://www.instagram.com/cey4hub/",
    icon: (
      <Fragment>
        <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045" />
        <path d="M8 3.892a4.108 4.108 0 1 0 0 8.216 4.108 4.108 0 0 0 0-8.216m0 6.775a2.667 2.667 0 1 1 0-5.334 2.667 2.667 0 0 1 0 5.334m5.23-6.937a.96.96 0 1 1-1.92 0 .96.96 0 0 1 1.92 0" />
      </Fragment>
    ),
  },
  {
    label: "TikTok",
    modifier: "tt",
    href: "https://www.tiktok.com/@cey4hub",
    icon: (
      <path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z" />
    ),
  },
];

const HIGHLIGHTS = [
  {
    title: "Eco-friendly products",
    text: "A curated range that combines quality, sustainability and everyday practicality.",
  },
  {
    title: "Built for every day",
    text: "Everyday essentials chosen so the sustainable option is also the easy one.",
  },
  {
    title: "Shipping worldwide",
    text: "Operating from the United Kingdom and delivering to customers across the globe.",
  },
];

const ComingSoon = () => {
  const [days, hours, minutes, seconds] = useCountdown(LAUNCH_DATE);
  const isLaunched = days + hours + minutes + seconds <= 0;

  const countdownUnits = [
    { label: days === 1 ? "Day" : "Days", value: days },
    { label: hours === 1 ? "Hour" : "Hours", value: hours },
    { label: minutes === 1 ? "Minute" : "Minutes", value: minutes },
    { label: seconds === 1 ? "Second" : "Seconds", value: seconds },
  ];

  return (
    <Fragment>
      <SEO
        titleTemplate="Coming Soon"
        description="Cey4Hub is getting a brand new look. Sustainable, eco-friendly products for a better tomorrow — launching soon."
      />
      <main className="c4soon">
        {/* Decorative background leaves */}
        <span className="c4soon__blob c4soon__blob--one" aria-hidden="true" />
        <span className="c4soon__blob c4soon__blob--two" aria-hidden="true" />

        <div className="c4soon__inner">
          <img className="c4soon__logo" src={LOGO} alt="CEY4HUB" />

          <span className="c4soon__badge">
            <span className="c4soon__dot" aria-hidden="true" />
            Coming soon
          </span>

          <h1 className="c4soon__title">
            Something greener is
            <span className="c4soon__title-accent"> on the way</span>
          </h1>

          <p className="c4soon__lead">
            We&rsquo;re putting the finishing touches to the new Cey4Hub store.
            Very soon you&rsquo;ll be able to shop our full range of
            sustainable, eco-friendly products in one place.
          </p>

          <section className="c4soon__countdown">
            <h2 className="c4soon__countdown-title">
              {isLaunched ? "We are live" : `Launching ${LAUNCH_LABEL}`}
            </h2>

            {isLaunched ? (
              <p className="c4soon__countdown-done">
                The wait is over &mdash; the new Cey4Hub store is open.
              </p>
            ) : (
              <ul className="c4soon__countdown-list">
                {countdownUnits.map((unit) => (
                  <li className="c4soon__countdown-unit" key={unit.label}>
                    <span className="c4soon__countdown-value">
                      {String(unit.value).padStart(2, "0")}
                    </span>
                    <span className="c4soon__countdown-label">
                      {unit.label}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <ul className="c4soon__highlights">
            {HIGHLIGHTS.map((item) => (
              <li className="c4soon__highlight" key={item.title}>
                <h2 className="c4soon__highlight-title">{item.title}</h2>
                <p className="c4soon__highlight-text">{item.text}</p>
              </li>
            ))}
          </ul>

          <div className="c4soon__contact">
            <h2 className="c4soon__contact-title">
              Need us in the meantime? Get in touch.
            </h2>
            <ul className="c4soon__contact-list">
              {CONTACT_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      {link.icon}
                    </svg>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="c4soon__social">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                className={`c4soon__social-link c4soon__social-link--${link.modifier}`}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  {link.icon}
                </svg>
              </a>
            ))}
          </div>

          <p className="c4soon__footnote">
            ©2026 Cey4hub. All rights reserved.
          </p>
        </div>
      </main>
    </Fragment>
  );
};

export default ComingSoon;
