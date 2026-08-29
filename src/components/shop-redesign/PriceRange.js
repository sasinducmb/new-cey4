import React from "react";

/*
 * Dual-handle price range filter.
 * Two overlaid range inputs so both handles stay keyboard reachable.
 * Bounds are derived from the products actually returned by the API.
 */
const PriceRange = ({ bounds, value, symbol, onChange }) => {
  const { min, max } = bounds;
  const span = Math.max(max - min, 1);
  const step = span > 200 ? 1 : 0.5;

  const setMin = (next) =>
    onChange({ min: Math.min(Number(next), value.max), max: value.max });
  const setMax = (next) =>
    onChange({ min: value.min, max: Math.max(Number(next), value.min) });

  const pct = (n) => ((n - min) / span) * 100;
  const format = (n) => `${symbol}${Number(n).toFixed(0)}`;

  return (
    <div className="c4shop__price">
      <div className="c4shop__price-bounds">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>

      <div className="c4shop__price-track">
        <span
          className="c4shop__price-fill"
          style={{ left: `${pct(value.min)}%`, right: `${100 - pct(value.max)}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value.min}
          onChange={(e) => setMin(e.target.value)}
          aria-label="Minimum price"
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value.max}
          onChange={(e) => setMax(e.target.value)}
          aria-label="Maximum price"
        />
      </div>

      <div className="c4shop__price-values">
        <span>{format(value.min)}</span>
        <span>{format(value.max)}</span>
      </div>
    </div>
  );
};

export default PriceRange;
