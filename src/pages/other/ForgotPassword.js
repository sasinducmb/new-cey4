import React, { Fragment, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import cogoToast from "cogo-toast";
import SEO from "../../components/seo";
import LayoutOne from "../../layouts/LayoutOne";
import AuthField from "../../components/auth/AuthField";
import { useForgotPasswordMutation } from "../../store/slices/user-slice";

const ILLUSTRATION = process.env.PUBLIC_URL + "/assets/img/auth/forgot-lock.png";

/*
 * Forgot Password — POST /user/forgot-password. The backend answers the same
 * way whether or not the email is registered, so the confirmation is shown
 * on any successful response.
 */
const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const t = setInterval(() => setCooldown((c) => c - 1), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  const sendLink = async () => {
    try {
      await forgotPassword(email.trim()).unwrap();
      setSent(true);
      setCooldown(60);
    } catch (error) {
      cogoToast.error(
        error?.data?.message || "Could not send the reset link. Please try again.",
        { position: "top-right" }
      );
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (isLoading || cooldown > 0) return;
    sendLink();
  };

  return (
    <Fragment>
      <SEO titleTemplate="Forgot Password" description="Reset your CEY4HUB password." />
      <LayoutOne headerTop="visible">
        <div className="c4auth">
          <div className="c4auth-soft">
            <div className="c4auth-shell">
              <div className="c4auth-illustration">
                <img src={ILLUSTRATION} alt="Reset your password" />
              </div>

              <div className="c4auth-card is-plain">
                <div className="c4auth-card__header is-center">
                  <div className="c4auth-badge">🔑</div>
                  <h1 className="c4auth-title">Forgot Your Password?</h1>
                  <p className="c4auth-subtitle">
                    Enter your registered email address and we'll send you a
                    secure link to reset your password. The link will expire in
                    1 hour.
                  </p>
                </div>

                <div className="c4auth-alert c4auth-alert--info">
                  <span className="c4auth-alert__icon">💡</span>
                  <span>
                    If you signed up with Google or Facebook, please use those
                    login options — password reset does not apply to social
                    logins.
                  </span>
                </div>

                <form onSubmit={handleSend}>
                  <AuthField
                    id="reset-email"
                    label="Registered Email Address"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />

                  <div className="c4auth-btn-stack" style={{ marginTop: 6 }}>
                    <button
                      type="submit"
                      className="c4auth-btn c4auth-btn--primary"
                      disabled={isLoading || cooldown > 0}
                    >
                      Send Reset Link
                    </button>
                    <button
                      type="button"
                      className="c4auth-btn c4auth-btn--outline"
                      onClick={() => navigate("/login-register")}
                    >
                      ← Back to Login
                    </button>
                  </div>
                </form>

                <p className="c4auth-footnote">
                  Remembered your password?
                  <span
                    className="c4auth-link"
                    onClick={() => navigate("/login-register")}
                  >
                    Sign in →
                  </span>
                </p>

                {sent && (
                  <div className="c4auth-preview">
                    <div className="c4auth-preview__eyebrow">Reset Link Sent</div>
                    <div style={{ fontSize: 28, marginBottom: 6 }}>📬</div>
                    <p className="c4auth-subtitle" style={{ marginBottom: 8 }}>
                      We sent a password reset link to{" "}
                      <span className="c4auth-strong">{email || "your email"}</span>.
                      Please check your inbox and spam folder. The link expires
                      in 1 hour.
                    </p>
                    <p className="c4auth-hint" style={{ margin: 0 }}>
                      Didn't receive it?{" "}
                      {cooldown > 0 ? (
                        <span>Resend available in {cooldown}s</span>
                      ) : (
                        <span
                          className="c4auth-link"
                          onClick={sendLink}
                        >
                          Resend link
                        </span>
                      )}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </LayoutOne>
    </Fragment>
  );
};

export default ForgotPassword;
