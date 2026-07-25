import React from "react";
import PropTypes from "prop-types";

/* Full-screen branded loading overlay shared across auth pages. */
const AuthOverlay = ({ show, text = "Cey4Hub" }) => {
  if (!show) return null;
  return (
    <div className="c4auth-overlay" role="status" aria-live="polite">
      <div className="c4auth-spinner" />
      <div className="c4auth-overlay__text">{text}</div>
    </div>
  );
};

AuthOverlay.propTypes = {
  show: PropTypes.bool,
  text: PropTypes.string,
};

export default AuthOverlay;
