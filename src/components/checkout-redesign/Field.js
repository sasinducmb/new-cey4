import React from "react";

/* Labelled input / select / textarea used across the checkout form. */
const Field = ({
  id,
  label,
  required,
  span,
  children,
  ...inputProps
}) => (
  <div className={span ? `c4co__field c4co__field--${span}` : "c4co__field"}>
    <label htmlFor={id}>
      {label}
      {required ? <span className="c4co__req" aria-hidden="true"> *</span> : null}
    </label>
    {children || <input id={id} required={required} {...inputProps} />}
  </div>
);

export default Field;
