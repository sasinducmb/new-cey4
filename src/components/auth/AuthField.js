import React, { useState } from "react";
import PropTypes from "prop-types";

/*
 * Reusable labeled form control for the CEY4HUB auth screens.
 * Supports text / email / tel / date / password (with show-hide toggle),
 * an optional trailing "valid" check, and a right-aligned header action
 * (e.g. a "Forgot Password?" link next to the label).
 */
const AuthField = ({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  optional = false,
  autoComplete,
  valid = false,
  headerAction = null,
  children,
}) => {
  const [reveal, setReveal] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword ? (reveal ? "text" : "password") : type;

  return (
    <div className="c4auth-field">
      <div className="c4auth-field__row">
        <label
          className={`c4auth-label${optional ? " c4auth-label--optional" : ""}`}
          htmlFor={id}
        >
          {label}
          {required && <span className="req">*</span>}
        </label>
        {headerAction}
      </div>

      <div className="c4auth-input-wrap">
        <input
          id={id}
          type={inputType}
          className="c4auth-input"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
        />
        {isPassword && (
          <button
            type="button"
            className="c4auth-input-action"
            onClick={() => setReveal((r) => !r)}
            aria-label={reveal ? "Hide password" : "Show password"}
          >
            {reveal ? "Hide" : "Show"}
          </button>
        )}
        {!isPassword && valid && value && (
          <span className="c4auth-input-valid" aria-hidden="true">
            ✓
          </span>
        )}
      </div>

      {children}
    </div>
  );
};

AuthField.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.node.isRequired,
  type: PropTypes.string,
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  required: PropTypes.bool,
  optional: PropTypes.bool,
  autoComplete: PropTypes.string,
  valid: PropTypes.bool,
  headerAction: PropTypes.node,
  children: PropTypes.node,
};

export default AuthField;
