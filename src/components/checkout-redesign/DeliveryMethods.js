import React from "react";

/*
 * Delivery method radio cards.
 * Values are the ones the order flow already sends; the prices come from
 * each product's own premium fields.
 */
const DeliveryMethods = ({ options, value, currency, onChange, name = "c4co-delivery" }) => (
  <div className="c4co__radios" role="radiogroup" aria-label="Delivery method">
    {options.map((option) => (
      <label
        key={option.value || "standard"}
        className={
          value === option.value ? "c4co__radio c4co__radio--active" : "c4co__radio"
        }
      >
        <input
          type="radio"
          name={name}
          value={option.value}
          checked={value === option.value}
          onChange={() => onChange(option.value)}
        />
        <span className="c4co__dot" aria-hidden="true" />
        <span className="c4co__radio-body">
          <span className="c4co__radio-title">{option.label}</span>
          <span className="c4co__radio-note">{option.note}</span>
        </span>
        <span className="c4co__radio-price">
          {option.cost > 0
            ? `${currency.currencySymbol}${option.cost.toFixed(2)}`
            : "Free"}
        </span>
      </label>
    ))}
  </div>
);

export default DeliveryMethods;
