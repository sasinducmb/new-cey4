import React from "react";

/*
 * Numbered pagination with first/last anchors and an ellipsis for long
 * runs. Page changes go through `onPageChange`, so the shop page keeps
 * owning the `/shop-grid-standard/:page` route.
 */
const buildPages = (current, total) => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push("start-gap");
  for (let page = start; page <= end; page += 1) pages.push(page);
  if (end < total - 1) pages.push("end-gap");
  pages.push(total);

  return pages;
};

const ShopPagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  return (
    <nav className="c4shop__pagination" aria-label="Product pages">
      <button
        type="button"
        className="c4shop__page c4shop__page--arrow"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Previous page"
      >
        ‹
      </button>

      {buildPages(currentPage, totalPages).map((page) =>
        typeof page === "number" ? (
          <button
            key={page}
            type="button"
            className={
              page === currentPage ? "c4shop__page c4shop__page--active" : "c4shop__page"
            }
            aria-current={page === currentPage ? "page" : undefined}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        ) : (
          <span className="c4shop__page-gap" key={page} aria-hidden="true">
            …
          </span>
        )
      )}

      <button
        type="button"
        className="c4shop__page c4shop__page--arrow"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Next page"
      >
        ›
      </button>
    </nav>
  );
};

export default ShopPagination;
