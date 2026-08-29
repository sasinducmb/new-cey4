import React from "react";

/*
 * Shown while the order is created, the payment session is opened and the
 * browser is handed over to the payment provider. The page must not be
 * closed during this window, hence the warning.
 */
const ProcessingOverlay = ({ title, text }) => (
  <div className="c4ord c4ord--processing">
    <div className="c4ord__panel">
      <div className="c4ord__art" aria-hidden="true">
        <svg viewBox="0 0 240 180" fill="none" role="presentation">
          <rect x="18" y="44" width="104" height="122" rx="10" fill="#3b6fd4" />
          <rect x="30" y="26" width="80" height="40" rx="6" fill="#f5b731" />
          <rect x="38" y="36" width="64" height="6" rx="3" fill="#fff" opacity=".7" />
          <rect x="38" y="48" width="44" height="6" rx="3" fill="#fff" opacity=".5" />
          <circle cx="70" cy="104" r="22" fill="#fff" opacity=".22" />
          <path d="M62 104a8 8 0 0 1 16 0M56 104a14 14 0 0 1 28 0" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          <rect x="118" y="86" width="96" height="60" rx="9" fill="#2e7d32" />
          <rect x="118" y="98" width="96" height="12" fill="#1b5e20" />
          <rect x="130" y="124" width="34" height="8" rx="4" fill="#fff" opacity=".6" />
          <rect x="140" y="70" width="86" height="54" rx="9" fill="#8bc34a" />
          <rect x="140" y="82" width="86" height="11" fill="#6ea23a" />
          <path d="M74 150a26 26 0 0 0 26-26v-22l-26-10-26 10v22a26 26 0 0 0 26 26" fill="#43a047" />
          <path d="m64 122 8 8 16-16" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="c4ord__card c4ord__card--center">
        <span className="c4ord__spinner" aria-hidden="true" />
        <h1 className="c4ord__title">{title}</h1>
        <p className="c4ord__text">{text}</p>

        <div className="c4ord__warn" role="status">
          <strong>⚠ Do not close or refresh this page.</strong>
          <p>
            Closing this page while payment is being processed may result in a
            failed transaction. You will be redirected automatically once the
            process is complete.
          </p>
        </div>
      </div>
    </div>
  </div>
);

export default ProcessingOverlay;
