import React from "react";
import { Link } from "react-router-dom";

const EmptyState = ({ icon, title, text, ctaLabel }) => (
  <div className="c4cart__empty">
    <span className="c4cart__empty-icon" aria-hidden="true">
      <i className={icon} />
    </span>
    <h2>{title}</h2>
    <p>{text}</p>
    <Link
      className="c4cart__btn c4cart__btn--primary"
      to={process.env.PUBLIC_URL + "/shop-grid-standard"}
    >
      {ctaLabel}
    </Link>
  </div>
);

export default EmptyState;
