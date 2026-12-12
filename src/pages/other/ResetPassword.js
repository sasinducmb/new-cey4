import React, { Fragment, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import cogoToast from "cogo-toast";
import SEO from "../../components/seo";
import LayoutOne from "../../layouts/LayoutOne";
import AuthField from "../../components/auth/AuthField";
import { useResetPasswordMutation } from "../../store/slices/user-slice";

const ILLUSTRATION = process.env.PUBLIC_URL + "/assets/img/auth/reset-phone.png";

/*
 * Set New Password — the emailed link is /reset-password/:token, and the
 * form posts the new password to /user/reset-password/:token.
 */
const ResetPassword = () => {
  const navigate = useNavigate();
  const { token } = useParams();
  const [resetPassword, { isLoading }] = useResetPasswordMutation();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [done, setDone] = useState(false);

  const reqs = [
    { key: "len", label: "At least 8 characters", met: password.length >= 8 },
    { key: "upper", label: "At least one uppercase letter (A–Z)", met: /[A-Z]/.test(password) },
    { key: "num", label: "At least one number (0–9)", met: /[0-9]/.test(password) },
    { key: "special", label: "At least one special character (!@#$%)", met: /[^A-Za-z0-9]/.test(password) },
    { key: "match", label: "Passwords match", met: password.length > 0 && password === confirm },
  ];

  const metCount = reqs.filter((r) => r.met).length;
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong", "Strong"][metCount];
  const allMet = reqs.every((r) => r.met);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading) return;
    if (!allMet) {
      cogoToast.error("Please meet all password requirements.", {
        position: "top-right",
      });
      return;
    }
    if (!token) {
      cogoToast.error("This reset link is invalid. Please request a new one.", {
        position: "top-right",
      });
      return;
    }
    try {
      await resetPassword({ token, password }).unwrap();
      setPassword("");
      setConfirm("");
      setDone(true);
    } catch (error) {
      cogoToast.error(
        error?.data?.message || "Could not reset your password. Please try again.",
        { position: "top-right" }
      );
    }
  };

  return (
    <Fragment>
      <SEO titleTemplate="Set New Password" description="Set a new CEY4HUB password." />
      <LayoutOne headerTop="visible">
        <div className="c4auth">
          <div className="c4auth-soft">
            <div className="c4auth-shell">
              <div className="c4auth-illustration">
                <img src={ILLUSTRATION} alt="Secure password reset" />
              </div>

              <div className="c4auth-card is-plain">
                <div className="c4auth-card__header is-center">
                  <div className="c4auth-badge">🔒</div>
                  <h1 className="c4auth-title">Set New Password</h1>
                  <p className="c4auth-subtitle">
                    Choose a strong new password for your CEY4HUB account. This
                    link is valid for 1 hour only.
                  </p>
                </div>

                {!done ? (
                  <form onSubmit={handleSubmit}>
                    <AuthField
                      id="new-password"
                      label="New Password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter new password"
                      autoComplete="new-password"
                      required
                    >
                      {password && (
                        <div className="c4auth-strength">
                          <div className="c4auth-strength__bars">
                            {[1, 2, 3, 4].map((i) => (
                              <span
                                key={i}
                                className={`c4auth-strength__bar${
                                  i <= metCount ? ` is-on-${Math.min(metCount, 4)}` : ""
                                }`}
                              />
                            ))}
                          </div>
                          <div className="c4auth-strength__label">
                            Strength: {strengthLabel}
                          </div>
                        </div>
                      )}
                    </AuthField>

                    <AuthField
                      id="confirm-new-password"
                      label="Confirm New Password"
                      type="password"
                      value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                      placeholder="Re-enter new password"
                      autoComplete="new-password"
                      required
                    />

                    <ul className="c4auth-reqs">
                      <li className="c4auth-reqs__title">Password Requirements</li>
                      {reqs.map((r) => (
                        <li
                          key={r.key}
                          className={`c4auth-req${r.met ? " is-met" : ""}`}
                        >
                          <span className="c4auth-req__dot">✓</span>
                          {r.label}
                        </li>
                      ))}
                    </ul>

                    <button
                      type="submit"
                      className="c4auth-btn c4auth-btn--primary"
                      disabled={!allMet || isLoading}
                    >
                      Set New Password
                    </button>
                  </form>
                ) : (
                  <div>
                    <div className="c4auth-benefits" style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 34, marginBottom: 6 }}>✅</div>
                      <div className="c4auth-strong" style={{ fontSize: 18 }}>
                        Password Updated!
                      </div>
                      <p className="c4auth-subtitle" style={{ marginTop: 6 }}>
                        Your password has been changed successfully. All other
                        active sessions have been signed out for your security.
                      </p>
                    </div>
                    <button
                      type="button"
                      className="c4auth-btn c4auth-btn--primary"
                      onClick={() => navigate("/login-register")}
                    >
                      → Sign in with New Password
                    </button>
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

export default ResetPassword;
