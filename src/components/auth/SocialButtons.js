import React from "react";
import PropTypes from "prop-types";
import cogoToast from "cogo-toast";

/*
 * Social sign-in buttons (Google / Facebook).
 * NOTE: These providers are not yet wired to the backend, so the buttons are
 * presentational and inform the user the option is coming soon. When OAuth
 * endpoints exist, replace the notify() handler with the real flow.
 */
const GoogleIcon = () => (
  <svg className="c4auth-btn__brandicon" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.1 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z" />
    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.1 29.6 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.5 0 10.5-2.1 14.3-5.5l-6.6-5.6C29.6 34.6 26.9 36 24 36c-5.2 0-9.6-3.3-11.2-7.9l-6.6 5.1C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.6 5.6C39.9 36.7 44 31 44 24c0-1.3-.1-2.3-.4-3.5z" />
  </svg>
);

const FacebookIcon = () => (
  <svg className="c4auth-btn__brandicon" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#1877F2" d="M24 12c0-6.6-5.4-12-12-12S0 5.4 0 12c0 6 4.4 11 10.1 11.9v-8.4H7.1V12h3v-2.6c0-3 1.8-4.6 4.5-4.6 1.3 0 2.7.2 2.7.2v2.9h-1.5c-1.5 0-2 .9-2 1.9V12h3.3l-.5 3.5h-2.8v8.4C19.6 23 24 18 24 12z" />
  </svg>
);

const SocialButtons = ({ verb = "Continue" }) => {
  const notify = (provider) =>
    cogoToast.info(`${provider} sign-in is coming soon.`, {
      position: "top-right",
    });

  return (
    <div className="c4auth-social">
      <button
        type="button"
        className="c4auth-btn c4auth-btn--outline"
        onClick={() => notify("Google")}
      >
        <GoogleIcon />
        {verb} with Google
      </button>
      <button
        type="button"
        className="c4auth-btn c4auth-btn--outline"
        onClick={() => notify("Facebook")}
      >
        <FacebookIcon />
        {verb} with Facebook
      </button>
    </div>
  );
};

SocialButtons.propTypes = {
  verb: PropTypes.string,
};

export default SocialButtons;
