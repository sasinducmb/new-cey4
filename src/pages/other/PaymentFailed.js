import React, { Fragment } from "react";
import { Link, useNavigate } from "react-router-dom";
import SEO from "../../components/seo";
import LayoutOne from "../../layouts/LayoutOne";
import NewsletterBar from "../../components/newdesign/NewsletterBar";

/*
 * Reached when a payment is cancelled or declined.
 *
 * NOTE: the payment provider's `cancel_url` currently points at
 * /login-register. Point it at /payment-failed for customers to land here.
 * Nothing is charged and the cart is untouched, so "Try Again" simply
 * returns to checkout.
 */
const PaymentFailed = () => {
  const navigate = useNavigate();

  return (
    <Fragment>
      <SEO
        titleTemplate="Payment Failed"
        description="We couldn't complete your payment."
      />

      <LayoutOne headerTop="visible">
        <main className="c4ord">
          <div className="c4wide">
            <nav className="c4ord__crumbs" aria-label="Breadcrumb">
              <Link to={process.env.PUBLIC_URL + "/"}>Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Checkout</span>
            </nav>

            <div className="c4ord__panel">
              <div className="c4ord__art" aria-hidden="true">
                <svg viewBox="0 0 240 180" fill="none" role="presentation">
                  <ellipse cx="120" cy="96" rx="104" ry="72" fill="#d9edf7" />
                  <rect x="62" y="44" width="66" height="108" rx="10" fill="#f4f7fa" stroke="#c7d5e0" strokeWidth="3" />
                  <rect x="72" y="58" width="46" height="66" rx="5" fill="#ffffff" />
                  <circle cx="95" cy="91" r="17" fill="#43a047" />
                  <path d="m88 91 5 5 10-11" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="80" y="132" width="30" height="7" rx="3.5" fill="#c7d5e0" />
                  <rect x="128" y="72" width="74" height="46" rx="8" fill="#f07c1c" transform="rotate(-9 128 72)" />
                  <rect x="127" y="84" width="74" height="10" fill="#d96a10" transform="rotate(-9 127 84)" />
                  <path d="M150 128c14 6 30 4 42-6" stroke="#2b3a45" strokeWidth="4" strokeLinecap="round" />
                  <path d="M186 118c8-4 14-12 14-12" stroke="#2b3a45" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </div>

              <div className="c4ord__card c4ord__card--center">
                <span className="c4ord__badge c4ord__badge--fail" aria-hidden="true">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2 1 21h22zm0 6a1 1 0 0 1 1 1v6a1 1 0 0 1-2 0V9a1 1 0 0 1 1-1m0 11a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5" />
                  </svg>
                </span>

                <h1 className="c4ord__title">Your Payment was Denied</h1>
                <p className="c4ord__text">
                  Sorry, we weren&rsquo;t able to complete your payment at this
                  time. Nothing has been charged and your basket is still saved.
                  Please try again.
                </p>

                <div className="c4ord__actions">
                  <button
                    type="button"
                    className="c4ord__btn c4ord__btn--primary"
                    onClick={() => navigate(process.env.PUBLIC_URL + "/checkout")}
                  >
                    Try Again
                  </button>
                  <Link
                    className="c4ord__btn c4ord__btn--outline"
                    to={process.env.PUBLIC_URL + "/cart"}
                  >
                    Cancel
                  </Link>
                </div>

                <p className="c4ord__help">
                  Still having trouble?{" "}
                  <Link to={process.env.PUBLIC_URL + "/contact"}>
                    Contact our team
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </main>

        <NewsletterBar />
      </LayoutOne>
    </Fragment>
  );
};

export default PaymentFailed;
