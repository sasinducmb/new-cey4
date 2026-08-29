import PropTypes from "prop-types";
import { useState } from "react";
import SectionHeading from "./SectionHeading";
import reviews from "./reviews";

const initials = (name) =>
  String(name || "?")
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

const Stars = ({ rating }) => (
  <span className="c4abt__stars" aria-label={`${rating} out of 5`}>
    {[1, 2, 3, 4, 5].map((index) => (
      <svg
        className={index <= rating ? "is-on" : ""}
        key={index}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.2-5.4-2.9-5.4 2.9 1-6.2L3.2 9.5l6.1-.9z" />
      </svg>
    ))}
  </span>
);

Stars.propTypes = { rating: PropTypes.number };

const Avatar = ({ src, name }) => {
  const [broken, setBroken] = useState(false);

  return (
    <span className="c4abt__avatar">
      {src && !broken ? (
        <img
          src={process.env.PUBLIC_URL + src}
          alt=""
          loading="lazy"
          onError={() => setBroken(true)}
        />
      ) : (
        <span className="c4abt__avatar-fallback" aria-hidden="true">
          {initials(name)}
        </span>
      )}
    </span>
  );
};

Avatar.propTypes = { src: PropTypes.string, name: PropTypes.string };

/*
 * Horizontal rail of review cards. The whole section is skipped when no
 * reviews have been supplied, so the page never shows an empty shelf.
 */
const ReviewsSection = () => {
  const visible = reviews.filter((review) => review.text);
  if (!visible.length) return null;

  return (
    <section className="c4abt__reviews" aria-labelledby="c4abt-reviews-heading">
      <div className="c4wide">
        <SectionHeading
          eyebrow="Customer Reviews"
          lead="What our"
          accent="Customers Say"
          id="c4abt-reviews-heading"
        />
      </div>

      <ul className="c4abt__rail">
        {visible.map((review) => (
          <li className="c4abt__review" key={review.id || review.name}>
            <div className="c4abt__review-head">
              <Avatar src={review.avatar} name={review.name} />
              <div>
                <p className="c4abt__review-name">{review.name}</p>
                <p className="c4abt__review-meta">{review.date}</p>
                {review.location ? (
                  <p className="c4abt__review-meta">{review.location}</p>
                ) : null}
                <Stars rating={review.rating || 5} />
              </div>
            </div>

            <p className="c4abt__review-text">{review.text}</p>
            <span className="c4abt__quote" aria-hidden="true">
              ”
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ReviewsSection;
