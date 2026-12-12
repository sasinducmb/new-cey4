import React, { Fragment, useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import cogoToast from "cogo-toast";
import SEO from "../../components/seo";
import LayoutOne from "../../layouts/LayoutOne";
import AuthOverlay from "../../components/auth/AuthOverlay";
import {
  useResendVerificationMutation,
  useVerifyEmailMutation,
} from "../../store/slices/user-slice";

const ILLUSTRATION = process.env.PUBLIC_URL + "/assets/img/auth/verify-email.png";
const VERIFIED_ART = process.env.PUBLIC_URL + "/assets/img/auth/email-verified.png";

const formatTime = (s) => {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
};

const EmailVerification = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [digits, setDigits] = useState(new Array(6).fill(""));
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [verified, setVerified] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(600); // presentational expiry timer
  const [verifyEmail] = useVerifyEmailMutation();
  const [resendVerification] = useResendVerificationMutation();
  const inputsRef = useRef([]);

  // Set on registration; sessionStorage keeps it across a page refresh.
  const email =
    location.state?.email || sessionStorage.getItem("pendingVerificationEmail");

  useEffect(() => {
    if (verified || secondsLeft <= 0) return undefined;
    const t = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [verified, secondsLeft]);

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (value.match(/^[0-9]$/) || value === "") {
      const newDigits = [...digits];
      newDigits[index] = value;
      setDigits(newDigits);
      if (value !== "" && index < 5) {
        inputsRef.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const text = (e.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, 6);
    if (!text) return;
    e.preventDefault();
    const newDigits = new Array(6).fill("");
    text.split("").forEach((d, i) => (newDigits[i] = d));
    setDigits(newDigits);
    inputsRef.current[Math.min(text.length, 5)]?.focus();
  };

  const handleResend = async () => {
    if (resending) return;

    if (!email) {
      cogoToast.error(
        "We could not tell which account to resend to. Please register or log in again.",
        { position: "top-right" }
      );
      return;
    }

    setResending(true);
    try {
      const response = await resendVerification({ email }).unwrap();
      cogoToast.success(
        response.message || "A new code is on its way. Check your inbox.",
        { position: "top-right" }
      );
      setDigits(new Array(6).fill(""));
      inputsRef.current[0]?.focus();
      setSecondsLeft(600);
    } catch (error) {
      cogoToast.error(
        error?.data?.message || "Could not resend the code. Please try again.",
        { position: "top-right" }
      );
      console.error("Resend verification error:", error);
    } finally {
      setResending(false);
    }
  };

  const handleVerify = async () => {
    const code = digits.join("");
    if (code.length !== 6) {
      cogoToast.error("Please enter a 6-digit code", { position: "top-right" });
      return;
    }
    setLoading(true);

    try {
      // Sending the email scopes the code to this account on the server.
      const response = await verifyEmail({ code, email }).unwrap();
      if (response.message) {
        setLoading(false);
        setVerified(true);
      }
    } catch (error) {
      setLoading(false);
      if (error.data && error.data.message) {
        cogoToast.error(`Verification failed: ${error.data.message}`, {
          position: "top-right",
        });
      } else {
        cogoToast.error("Verification failed, please try again", {
          position: "top-right",
        });
      }
    }
  };

  return (
    <Fragment>
      <AuthOverlay show={loading} />
      <SEO
        titleTemplate="Verify Email"
        description="Verify your CEY4HUB email address."
      />
      <LayoutOne headerTop="visible">
        <div className="c4auth">
          <div className="c4auth-soft">
            <div className="c4auth-shell">
              {/* Illustration */}
              <div className="c4auth-illustration">
                <img
                  src={verified ? VERIFIED_ART : ILLUSTRATION}
                  alt={verified ? "Email verified" : "Verify your email"}
                />
              </div>

              {/* Card */}
              {!verified ? (
                <div className="c4auth-card is-plain">
                  <div className="c4auth-card__header is-center">
                    <div className="c4auth-badge">✉️</div>
                    <h1 className="c4auth-title">Verify Your Email</h1>
                    <p className="c4auth-subtitle">
                      We've sent a 6-digit verification code to your email.
                      Enter the code below to activate your account.
                    </p>
                  </div>

                  <div className="c4auth-otp-label">Enter Verification Code</div>
                  <div className="c4auth-otp" onPaste={handlePaste}>
                    {digits.map((digit, index) => (
                      <input
                        key={index}
                        ref={(el) => (inputsRef.current[index] = el)}
                        type="text"
                        inputMode="numeric"
                        id={`digit-${index}`}
                        value={digit}
                        onChange={(e) => handleChange(e, index)}
                        onKeyDown={(e) => handleKeyDown(e, index)}
                        maxLength="1"
                        aria-label={`Digit ${index + 1}`}
                      />
                    ))}
                  </div>

                  <div className="c4auth-otp-meta">
                    <span>Code expires in: {formatTime(secondsLeft)}</span>
                    <span
                      className="c4auth-link"
                      onClick={handleResend}
                      style={{
                        pointerEvents: resending ? "none" : "auto",
                        opacity: resending ? 0.6 : 1,
                      }}
                    >
                      {resending ? "Sending..." : "Resend code"}
                    </span>
                  </div>

                  <div className="c4auth-btn-stack">
                    <button
                      type="button"
                      className="c4auth-btn c4auth-btn--primary"
                      onClick={handleVerify}
                    >
                      ✓ Verify Email
                    </button>
                    <button
                      type="button"
                      className="c4auth-btn c4auth-btn--outline"
                      onClick={() => navigate("/login-register")}
                    >
                      ← Back To Registration
                    </button>
                  </div>

                  <p className="c4auth-footnote">
                    Didn't receive the email? Check your spam/junk folder, or{" "}
                    <span
                      className="c4auth-link"
                      onClick={() => navigate("/login-register")}
                    >
                      change your email address
                    </span>
                    .
                  </p>
                </div>
              ) : (
                /* -------- Success state (Email Verified) -------- */
                <div className="c4auth-card is-plain">
                  <div className="c4auth-card__header is-center">
                    <div className="c4auth-badge is-success">✓</div>
                    <h1 className="c4auth-title">Email Verified!</h1>
                    <p className="c4auth-subtitle">
                      Your email address has been successfully verified. Your
                      account is now fully activated.
                    </p>
                  </div>

                  <ul className="c4auth-benefits">
                    <li className="c4auth-benefit">
                      <span className="c4auth-benefit__check">✓</span>
                      Account created &amp; activated
                    </li>
                    <li className="c4auth-benefit">
                      <span className="c4auth-benefit__check">✓</span>
                      Welcome email sent to your inbox
                    </li>
                    <li className="c4auth-benefit">
                      <span className="c4auth-benefit__check">✓</span>
                      You're ready to start shopping
                    </li>
                  </ul>

                  <div className="c4auth-btn-stack">
                    <button
                      type="button"
                      className="c4auth-btn c4auth-btn--primary"
                      onClick={() => navigate("/my-account")}
                    >
                      Go To My Account
                    </button>
                    <button
                      type="button"
                      className="c4auth-btn c4auth-btn--soft"
                      onClick={() => navigate("/")}
                    >
                      Start Shopping
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </LayoutOne>
    </Fragment>
  );
};

export default EmailVerification;
