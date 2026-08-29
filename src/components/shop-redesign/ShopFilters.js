import React, { useState } from "react";
import PriceRange from "./PriceRange";
import { RATING_FILTERS } from "../../config/shop-filters";

/*
 * Reusable collapsible filter section.
 */
const FilterGroup = ({ title, children, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="c4shop__group">
      <button
        type="button"
        className="c4shop__group-head"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {title}
        <span className="c4shop__group-icon" aria-hidden="true">
          {open ? "−" : "+"}
        </span>
      </button>
      {open ? <div className="c4shop__group-body">{children}</div> : null}
    </div>
  );
};

/*
 * A single checkbox row. Behaves as a radio within its group (one active
 * filter per group), matching the existing filter contract, but is drawn
 * as the square checkbox from the reference design.
 */
const FilterOption = ({ id, label, checked, count, disabled, hint, onChange }) => (
  <li className="c4shop__option">
    <label className={disabled ? "c4shop__check c4shop__check--disabled" : "c4shop__check"}>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={() => onChange(id)}
      />
      <span className="c4shop__box" aria-hidden="true" />
      <span className="c4shop__label">{label}</span>
      {hint ? <span className="c4shop__hint">{hint}</span> : null}
      {!disabled && count != null ? (
        <span className="c4shop__count">{count}</span>
      ) : null}
    </label>
  </li>
);

/*
 * Shop sidebar — Category / Materials / Price Range / Customer Reviews.
 *
 * Every option only changes local filter state on the shop page; no
 * request is made from here. Category options come from
 * `buildCategoryOptions`, which maps the design's names onto whatever
 * `/sales/getCategories` returned.
 */
const ShopFilters = ({
  categoryOptions,
  materialOptions,
  selectedCategory,
  selectedMaterial,
  minRating,
  priceBounds,
  priceRange,
  currencySymbol,
  categoriesLoading,
  activeCount,
  onCategoryChange,
  onMaterialChange,
  onRatingChange,
  onPriceChange,
  onClearAll,
}) => (
  <aside className="c4shop__sidebar" aria-label="Product filters">
    <div className="c4shop__sidebar-head">
      <h2 className="c4shop__sidebar-title">Filtered By</h2>
      {activeCount > 0 ? (
        <button type="button" className="c4shop__clear" onClick={onClearAll}>
          Clear all
        </button>
      ) : null}
    </div>

    <FilterGroup title="Category">
      {categoriesLoading ? (
        <p className="c4shop__note">Loading categories…</p>
      ) : (
        <ul className="c4shop__options">
          <FilterOption
            id=""
            label="All"
            checked={!selectedCategory}
            onChange={() => onCategoryChange("")}
          />
          {categoryOptions.map((option) => (
            <FilterOption
              key={option.id}
              id={option.value ?? ""}
              label={option.label}
              checked={!!option.value && option.value === selectedCategory}
              count={option.count}
              disabled={!option.value}
              hint={!option.value ? "Soon" : null}
              onChange={onCategoryChange}
            />
          ))}
        </ul>
      )}
    </FilterGroup>

    <FilterGroup title="Materials">
      <ul className="c4shop__options">
        <FilterOption
          id=""
          label="All"
          checked={!selectedMaterial}
          onChange={() => onMaterialChange("")}
        />
        {materialOptions.map((option) => (
          <FilterOption
            key={option.id}
            id={option.id}
            label={option.label}
            checked={option.id === selectedMaterial}
            count={option.count}
            onChange={onMaterialChange}
          />
        ))}
      </ul>
    </FilterGroup>

    <FilterGroup title="Price Range">
      <PriceRange
        bounds={priceBounds}
        value={priceRange}
        symbol={currencySymbol}
        onChange={onPriceChange}
      />
    </FilterGroup>

    <FilterGroup title="Customer Reviews">
      <ul className="c4shop__options">
        {RATING_FILTERS.map((option) => (
          <li className="c4shop__option" key={option.id}>
            <label className="c4shop__check">
              <input
                type="checkbox"
                checked={minRating === option.value}
                onChange={() => onRatingChange(option.value)}
              />
              <span className="c4shop__box" aria-hidden="true" />
              {option.value > 0 ? (
                <span className="c4shop__stars">
                  <span aria-hidden="true">{"★".repeat(option.value)}</span>
                  <span className="sr-only">{option.value} stars</span>
                </span>
              ) : null}
              <span className="c4shop__label">{option.label}</span>
            </label>
          </li>
        ))}
      </ul>
    </FilterGroup>
  </aside>
);

export default ShopFilters;
