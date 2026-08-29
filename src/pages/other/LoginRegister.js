import React, { Fragment, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Modal, Button } from "react-bootstrap";
import cogoToast from "cogo-toast";
import SEO from "../../components/seo";
import LayoutOne from "../../layouts/LayoutOne";
import AuthOverlay from "../../components/auth/AuthOverlay";
import AuthField from "../../components/auth/AuthField";
import SocialButtons from "../../components/auth/SocialButtons";
import {
  useRegisterUserMutation,
  useLoginMutation,
} from "../../store/slices/user-slice";

const LOGO = process.env.PUBLIC_URL + "/assets/img/logo/logo.png";
const BOTANICAL = process.env.PUBLIC_URL + "/assets/img/auth/botanical-bg.png";

// Purely presentational password-strength estimate (register form only).
const getPasswordStrength = (pw) => {
  if (!pw) return { score: 0, label: "" };
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const labels = ["", "Weak", "Fair", "Good", "Strong"];
  return { score, label: labels[score] };
};

const LoginRegister = () => {
  const navigate = useNavigate();

  // ---- form state (unchanged API fields) ----
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  // reseller-specific fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [fullAddress, setFullAddress] = useState("");
  const [sellingPlatform, setSellingPlatform] = useState("");
  const [otherPlatform, setOtherPlatform] = useState("");

  const [registerUser] = useRegisterUserMutation();
  const [login] = useLoginMutation();
  const [loading, setLoading] = useState(false);
  const [userType, setUserType] = useState("regular");
  const [activeTab, setActiveTab] = useState("login");

  // Terms and conditions modal state
  const [showTerms, setShowTerms] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  // ---- presentation-only state (not sent to backend) ----
  const [loginError, setLoginError] = useState("");
  const [keepSignedIn, setKeepSignedIn] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [emailOptIn, setEmailOptIn] = useState(false);
  const [smsOptIn, setSmsOptIn] = useState(false);

  const strength = getPasswordStrength(password);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    try {
      const response = await login({ email, password }).unwrap();

      if (response.message) {
        const userRole = response.user.role; // assuming the backend sends `role`

        cogoToast.success("Login successful", { position: "top-right" });

        if (userRole === "admin") {
          // Full redirect to admin dashboard running on port 3001
          window.location.href = process.env.REACT_APP_DASHBOARD_URL;
        } else if (userRole === "user" || userRole === "reseller") {
          // Navigate within the current React app
          navigate("/");
        } else {
          // Optional: handle unknown role
          cogoToast.error("Unknown role. Access denied.", {
            position: "top-right",
          });
        }
      }
    } catch (error) {
      if (error.status === 400 && error.data && error.data.message) {
        setLoginError(error.data.message);
        cogoToast.error(`Login failed: ${error.data.message}`, {
          position: "top-right",
        });
      } else {
        setLoginError("Incorrect email or password. Please try again.");
        cogoToast.error("Login failed, please try again", {
          position: "top-right",
        });
      }
    }
  };

  const handleUserTypeChange = (newUserType) => {
    setUserType(newUserType);
    // If switching to reseller, show terms modal
    if (newUserType === "reseller" && !acceptedTerms) {
      setShowTerms(true);
    }
  };

  const handleCloseTerms = () => {
    setShowTerms(false);
    // If terms were not accepted, revert to regular user
    if (!acceptedTerms) {
      setUserType("regular");
    }
  };

  // Handle terms acceptance
  const handleAcceptTerms = () => {
    setAcceptedTerms(true);
    setShowTerms(false);
  };

  // Wipes every field the register form touches. `email` and `password` are
  // shared with the login form, so this leaves that tab blank too.
  const resetRegisterForm = () => {
    setName("");
    setPassword("");
    setConfirmPassword("");
    setEmail("");
    setCity("");
    setState("");
    setCountry("");
    setPhoneNumber("");
    setFirstName("");
    setLastName("");
    setFullAddress("");
    setSellingPlatform("");
    setOtherPlatform("");
    setUserType("regular");
    setAcceptedTerms(false);
    setAgreeTerms(false);
    setEmailOptIn(false);
    setSmsOptIn(false);
    setLoginError("");
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    // Check if password and confirm password match
    if (password !== confirmPassword) {
      cogoToast.error("Passwords do not match", { position: "top-right" });
      return;
    }

    // Additional validation for reseller
    if (userType === "reseller") {
      if (!firstName || !lastName || !fullAddress || !sellingPlatform) {
        cogoToast.error("Please fill in all required reseller fields", {
          position: "top-right",
        });
        return;
      }
      if (sellingPlatform === "Other" && !otherPlatform) {
        cogoToast.error("Please specify your selling platform", {
          position: "top-right",
        });
        return;
      }
    }

    setLoading(true);
    try {
      const registrationData = {
        name,
        password,
        email,
        city,
        state,
        country,
        phoneNumber,
        userType,
        // Include reseller-specific data if applicable
        ...(userType === "reseller" && {
          firstName,
          lastName,
          fullAddress,
          sellingPlatform:
            sellingPlatform === "Other" ? otherPlatform : sellingPlatform,
        }),
      };

      const response = await registerUser(registrationData).unwrap();

      if (response.message) {
        setLoading(false);

        // Mail delivery is down and the backend activated the account instead,
        // so there is no code to enter — drop them on the login tab.
        if (response.autoVerified) {
          sessionStorage.removeItem("pendingVerificationEmail");
          cogoToast.success(response.message, { position: "top-right" });
          resetRegisterForm();
          setActiveTab("login");
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }

        // The verification page needs the address to be able to resend the code.
        sessionStorage.setItem("pendingVerificationEmail", email);
        if (response.emailSent === false) {
          cogoToast.warn(response.message, { position: "top-right" });
        }
        resetRegisterForm();
        navigate("/email-verification", { state: { email } });
      }
    } catch (error) {
      setLoading(false);
      // Check if the error is a specific API response
      if (error.status === 400 && error.data && error.data.message) {
        if (error.data.message === "User already exists") {
          cogoToast.error(
            "User already exists. Please use a different email.",
            { position: "top-right" }
          );
        } else {
          cogoToast.error(`Registration failed: ${error.data.message}`, {
            position: "top-right",
          });
        }
      } else {
        // General error handling
        cogoToast.error("Registration failed, please try again", {
          position: "top-right",
        });
      }
      console.error("Registration error:", error);
    }
  };

  const isRegister = activeTab === "register";

  return (
    <Fragment>
      <AuthOverlay show={loading} />
      <SEO
        titleTemplate={isRegister ? "Register" : "Login"}
        description="Sign in or create your CEY4HUB account."
      />
      <LayoutOne headerTop="visible" hideFooter={!isRegister}>
        <div className={`c4auth${isRegister ? "" : " is-compact"}`}>
          <div
            className="c4auth-botanical"
            style={{ backgroundImage: `linear-gradient(rgba(226,235,216,0.55),rgba(226,235,216,0.55)), url(${BOTANICAL})` }}
          >
            <div className={`c4auth-shell${isRegister ? " is-wide" : ""}`}>
              {/* Brand panel */}
              <div className="c4auth-brand">
                <img className="c4auth-brand__logo" src={LOGO} alt="CEY4HUB" />
                <p className="c4auth-brand__tagline">
                  Sustainable Choices for a Better Tomorrow.
                </p>
              </div>

              {/* Card */}
              <div className="c4auth-card">
                <div className="c4auth-tabs" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={!isRegister}
                    className={`c4auth-tab${!isRegister ? " is-active" : ""}`}
                    onClick={() => setActiveTab("login")}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isRegister}
                    className={`c4auth-tab${isRegister ? " is-active" : ""}`}
                    onClick={() => setActiveTab("register")}
                  >
                    Sign Up
                  </button>
                </div>

                {/* ---------------- LOGIN ---------------- */}
                {!isRegister && (
                  <form onSubmit={handleLogin}>
                    <div className="c4auth-card__header">
                      <h1 className="c4auth-title">Welcome Back</h1>
                      <p className="c4auth-subtitle">Sign in to your account</p>
                    </div>

                    {loginError && (
                      <div className="c4auth-alert c4auth-alert--error" role="alert">
                        <span className="c4auth-alert__icon">⚠</span>
                        <span>
                          {loginError}{" "}
                          <span
                            className="c4auth-link"
                            onClick={() => navigate("/forgot-password")}
                          >
                            reset your password
                          </span>
                          .
                        </span>
                      </div>
                    )}

                    <AuthField
                      id="login-email"
                      label="Email Address"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      autoComplete="email"
                      valid
                      required
                    />

                    <AuthField
                      id="login-password"
                      label="Password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      required
                      headerAction={
                        <span
                          className="c4auth-link"
                          onClick={() => navigate("/forgot-password")}
                        >
                          Forgot Password?
                        </span>
                      }
                    />

                    <label className="c4auth-check">
                      <input
                        type="checkbox"
                        checked={keepSignedIn}
                        onChange={(e) => setKeepSignedIn(e.target.checked)}
                      />
                      <span>Keep me signed in on this device</span>
                    </label>

                    <button type="submit" className="c4auth-btn c4auth-btn--primary" style={{ marginTop: 8 }}>
                      Sign In
                    </button>

                    <div className="c4auth-divider">or continue with</div>
                    <SocialButtons verb="Continue" />

                    <p className="c4auth-footnote">
                      Don't have an account?
                      <span
                        className="c4auth-link"
                        onClick={() => setActiveTab("register")}
                      >
                        Create one free
                      </span>
                      <span className="c4auth-footnote__sep" aria-hidden="true">
                        ·
                      </span>
                      <span className="c4auth-link" onClick={() => navigate("/")}>
                        Continue as Guest →
                      </span>
                    </p>
                  </form>
                )}

                {/* ---------------- REGISTER ---------------- */}
                {isRegister && (
                  <form onSubmit={handleRegister}>
                    <div className="c4auth-card__header">
                      <h1 className="c4auth-title">Create Your Account</h1>
                      <p className="c4auth-subtitle">
                        Join CEY4HUB — it's free and takes less than a minute.
                      </p>
                    </div>

                    <div className="c4auth-section-label">Account Credentials</div>

                    <AuthField
                      id="username"
                      label="Username"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Choose a username"
                      autoComplete="username"
                      required
                    />

                    <AuthField
                      id="register-email"
                      label="Email Address"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      autoComplete="email"
                      valid
                      required
                    />

                    <AuthField
                      id="register-password"
                      label="Password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create a password"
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
                                  i <= strength.score ? ` is-on-${strength.score}` : ""
                                }`}
                              />
                            ))}
                          </div>
                          <div className="c4auth-strength__label">
                            Password strength: {strength.label}
                          </div>
                        </div>
                      )}
                    </AuthField>

                    <AuthField
                      id="confirm-password"
                      label="Confirm Password"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter your password"
                      autoComplete="new-password"
                      required
                    >
                      {confirmPassword && password !== confirmPassword && (
                        <div className="c4auth-hint" style={{ color: "#c0392b" }}>
                          Passwords do not match.
                        </div>
                      )}
                    </AuthField>

                    {/* Register-as selection */}
                    <div className="c4auth-field">
                      <label className="c4auth-label">Register as</label>
                      <div className="c4auth-radios">
                        <label
                          className={`c4auth-radio${
                            userType === "regular" ? " is-active" : ""
                          }`}
                        >
                          <input
                            type="radio"
                            name="userType"
                            value="regular"
                            checked={userType === "regular"}
                            onChange={() => handleUserTypeChange("regular")}
                          />
                          Regular User
                        </label>
                        <label
                          className={`c4auth-radio${
                            userType === "reseller" ? " is-active" : ""
                          }`}
                        >
                          <input
                            type="radio"
                            name="userType"
                            value="reseller"
                            checked={userType === "reseller"}
                            onChange={() => handleUserTypeChange("reseller")}
                          />
                          Reseller
                          {acceptedTerms && (
                            <span style={{ color: "#2e7d32", fontSize: 12, marginLeft: 4 }}>
                              ✓
                            </span>
                          )}
                        </label>
                      </div>
                    </div>

                    {/* Reseller fields */}
                    {userType === "reseller" && (
                      <div className="c4auth-fieldset">
                        <h5 className="c4auth-fieldset__title">
                          Reseller Information
                        </h5>
                        <div className="c4auth-grid-2">
                          <AuthField
                            id="firstName"
                            label="First Name"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            required
                          />
                          <AuthField
                            id="lastName"
                            label="Last Name"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            required
                          />
                        </div>

                        <div className="c4auth-field">
                          <label className="c4auth-label" htmlFor="fullAddress">
                            Full Postal Address<span className="req">*</span>
                          </label>
                          <textarea
                            id="fullAddress"
                            className="c4auth-textarea"
                            rows="3"
                            placeholder="Enter your complete address including country"
                            value={fullAddress}
                            onChange={(e) => setFullAddress(e.target.value)}
                            required
                          />
                        </div>

                        <div className="c4auth-field">
                          <label className="c4auth-label" htmlFor="sellingPlatform">
                            Selling Platform<span className="req">*</span>
                          </label>
                          <select
                            id="sellingPlatform"
                            className="c4auth-select"
                            value={sellingPlatform}
                            onChange={(e) => setSellingPlatform(e.target.value)}
                            required
                          >
                            <option value="">Select Platform</option>
                            <option value="Amazon">Amazon</option>
                            <option value="Etsy">Etsy</option>
                            <option value="E-bay">E-bay</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>

                        {sellingPlatform === "Other" && (
                          <AuthField
                            id="otherPlatform"
                            label="Please specify your platform"
                            value={otherPlatform}
                            onChange={(e) => setOtherPlatform(e.target.value)}
                            placeholder="Enter your selling platform"
                            required
                          />
                        )}

                        <AuthField
                          id="resellerPhone"
                          label="Contact Number"
                          type="tel"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          placeholder="Enter your contact number"
                          required
                        />
                      </div>
                    )}

                    {/* Regular user fields */}
                    {userType === "regular" && (
                      <>
                        <div className="c4auth-section-label">
                          Contact & Location
                        </div>
                        <div className="c4auth-grid-2">
                          <AuthField
                            id="city"
                            label="City"
                            optional
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                          />
                          <AuthField
                            id="state"
                            label="State"
                            optional
                            value={state}
                            onChange={(e) => setState(e.target.value)}
                          />
                        </div>
                        <div className="c4auth-grid-2">
                          <AuthField
                            id="phone"
                            label="Phone Number"
                            type="tel"
                            optional
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                          />
                          <AuthField
                            id="country"
                            label="Country"
                            optional
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                          />
                        </div>
                      </>
                    )}

                    {/* Consent (presentational opt-ins) */}
                    <div className="c4auth-section-label">Consent</div>
                    <label className="c4auth-check">
                      <input
                        type="checkbox"
                        checked={agreeTerms}
                        onChange={(e) => setAgreeTerms(e.target.checked)}
                      />
                      <span>
                        I agree to the{" "}
                        <span
                          className="c4auth-link"
                          onClick={(ev) => {
                            ev.preventDefault();
                            navigate("/Terms-and-Conditions");
                          }}
                        >
                          Terms of Service
                        </span>{" "}
                        and{" "}
                        <span
                          className="c4auth-link"
                          onClick={(ev) => {
                            ev.preventDefault();
                            navigate("/privacy-policy");
                          }}
                        >
                          Privacy Policy
                        </span>
                        .
                      </span>
                    </label>
                    <label className="c4auth-check">
                      <input
                        type="checkbox"
                        checked={emailOptIn}
                        onChange={(e) => setEmailOptIn(e.target.checked)}
                      />
                      <span>
                        I would like to receive promotional emails and offers.
                      </span>
                    </label>
                    <label className="c4auth-check">
                      <input
                        type="checkbox"
                        checked={smsOptIn}
                        onChange={(e) => setSmsOptIn(e.target.checked)}
                      />
                      <span>
                        I would like to receive SMS notifications about my orders.
                      </span>
                    </label>

                    <button
                      type="submit"
                      className="c4auth-btn c4auth-btn--primary"
                      style={{ marginTop: 10 }}
                      disabled={userType === "reseller" && !acceptedTerms}
                    >
                      Sign Up
                    </button>
                    {userType === "reseller" && !acceptedTerms && (
                      <div
                        className="c4auth-hint"
                        style={{ color: "#c0392b", textAlign: "center", marginTop: 8 }}
                      >
                        Please accept reseller terms to continue.
                      </div>
                    )}

                    <div className="c4auth-divider">or sign up with</div>
                    <SocialButtons verb="Sign up" />

                    <p className="c4auth-footnote">
                      Already have an account?
                      <span
                        className="c4auth-link"
                        onClick={() => setActiveTab("login")}
                      >
                        Sign in →
                      </span>
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Terms and Conditions Modal (reseller) */}
        <Modal show={showTerms} onHide={handleCloseTerms} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Reseller Terms and Conditions</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div style={{ maxHeight: "400px", overflowY: "auto" }}>
              <h5>Terms and Conditions for Resellers</h5>
              <p>
                By selecting "Reseller" and proceeding with registration, you
                agree to the following terms:
              </p>
              <ol>
                <li>You will represent our products professionally and accurately.</li>
                <li>You agree to follow all applicable laws and regulations in your jurisdiction.</li>
                <li>You will not engage in deceptive or misleading marketing practices.</li>
                <li>You understand that reseller pricing and terms may differ from regular customers.</li>
                <li>You agree to maintain accurate records of your sales and transactions.</li>
                <li>You will comply with all platform-specific rules (Amazon, Etsy, eBay, etc.).</li>
                <li>You understand that this agreement may be terminated by either party with notice.</li>
              </ol>
              <p>
                <strong>Note:</strong> Additional terms may apply based on your
                selling platform and location.
              </p>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseTerms}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleAcceptTerms}>
              Accept Terms
            </Button>
          </Modal.Footer>
        </Modal>
      </LayoutOne>
    </Fragment>
  );
};

export default LoginRegister;
