import React from "react";

export const SORT_OPTIONS = [
  { value: "default", label: "Featured" },
  { value: "priceLowToHigh", label: "Price: Low to High" },
  { value: "priceHighToLow", label: "Price: High to Low" },
  { value: "nameAToZ", label: "Name: A to Z" },
  { value: "bestSelling", label: "Best Selling" },
];

/*
 * Toolbar above the grid: search, result summary, active filter chips
 * and sorting. Sorting and searching are applied client-side to the
 * products already in the store — no extra API traffic.
 */
const ShopToolbar = ({
  searchTerm,
  onSearchChange,
  chips,
  from,
  to,
  total,
  sortValue,
  onSortChange,
  onOpenFilters,
}) => (
  <div className="c4shop__toolbar">
    <div className="c4shop__toolbar-row">
      <div className="c4shop__search">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.44.44.900.900l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.917-.884M12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
        </svg>
        <input
          type="search"
          value={searchTerm}
          placeholder="Search products…"
          aria-label="Search products"
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <button type="button" className="c4shop__filter-btn" onClick={onOpenFilters}>
        Filters
        {chips.length ? <span className="c4shop__filter-badge">{chips.length}</span> : null}
      </button>

      <label className="c4shop__sort">
        <span>Sort by</span>
        <select value={sortValue} onChange={(e) => onSortChange(e.target.value)}>
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </div>

    <div className="c4shop__toolbar-row c4shop__toolbar-row--meta">
      <p className="c4shop__result" aria-live="polite">
        {total > 0 ? (
          <>
            Showing <strong>{from}–{to}</strong> of <strong>{total}</strong> products
          </>
        ) : (
          "No products match these filters"
        )}
      </p>

      {chips.length ? (
        <ul className="c4shop__chips">
          {chips.map((chip) => (
            <li key={chip.key}>
              <button type="button" onClick={chip.onRemove}>
                {chip.label}
                <span aria-hidden="true">×</span>
                <span className="sr-only"> — remove filter</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  </div>
);

export default ShopToolbar;
