import React, { useState } from "react";
import { sanitizeHtml } from "../../helpers/sanitize-html";

/* Rows are hidden when the backend has no value for them. Booleans and
   the "true"/"false" strings the API sends read better as Yes / No. */
const displayValue = (value) => {
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (value === "true") return "Yes";
  if (value === "false") return "No";
  return value;
};

const SpecRow = ({ label, value }) =>
  value === null || value === undefined || value === "" ? null : (
    <div className="c4pdp__spec-row">
      <dt>{label}</dt>
      <dd>{displayValue(value)}</dd>
    </div>
  );

const capitalise = (value) =>
  value ? String(value).charAt(0).toUpperCase() + String(value).slice(1) : value;

const partSummary = (part) => {
  if (!part || !part.partName) return null;
  const bits = [
    part.partName,
    part.width && `Width: ${part.width}cm`,
    part.height && `Height: ${part.height}cm`,
    part.length && `Length: ${part.length}cm`,
    part.weight && `Weight: ${part.weight}g`,
  ].filter(Boolean);
  return bits.join(" · ");
};

const TABS = ["description", "specifications", "reviews"];

/*
 * Description / Specifications / Reviews tabs.
 *
 * Every field read here is the same one the previous specification block
 * read — dimensions, features, material, colour, department and the two
 * itemRelatedParts objects — just laid out as a definition list.
 */
const ProductTabs = ({ product, activeTab, onTabChange, reviewCount }) => {
  const [internal, setInternal] = useState("description");
  const active = activeTab || internal;

  const setTab = (tab) => {
    setInternal(tab);
    if (onTabChange) onTabChange(tab);
  };

  const features =
    product.features && product.features.length > 0
      ? String(product.features[0])
          .split(",")
          .map((f) => f.trim())
          .filter(Boolean)
      : [];

  const dims = product.dimensions || {};

  const labels = {
    description: "Description",
    specifications: "Specifications",
    reviews: `Reviews & Ratings${reviewCount ? ` (${reviewCount})` : ""}`,
  };

  return (
    <section className="c4pdp__tabs" id="c4pdp-tabs">
      <div className="c4pdp__tablist" role="tablist" aria-label="Product information">
        {TABS.map((tab) => (
          <button
            type="button"
            key={tab}
            role="tab"
            id={`c4pdp-tab-${tab}`}
            aria-selected={active === tab}
            aria-controls={`c4pdp-panel-${tab}`}
            className={
              active === tab ? "c4pdp__tab c4pdp__tab--active" : "c4pdp__tab"
            }
            onClick={() => setTab(tab)}
          >
            {labels[tab]}
          </button>
        ))}
      </div>

      {active === "description" ? (
        <div
          className="c4pdp__panel-body c4pdp__prose"
          role="tabpanel"
          id="c4pdp-panel-description"
          aria-labelledby="c4pdp-tab-description"
        >
          {product.fullDescription ? (
            <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(product.fullDescription) }} />
          ) : product.shortDescription ? (
            <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(product.shortDescription) }} />
          ) : (
            <p className="c4pdp__muted">No description available.</p>
          )}
        </div>
      ) : null}

      {active === "specifications" ? (
        <div
          className="c4pdp__panel-body"
          role="tabpanel"
          id="c4pdp-panel-specifications"
          aria-labelledby="c4pdp-tab-specifications"
        >
          <div className="c4pdp__spec-grid">
            <div className="c4pdp__spec-card">
              <h3>Dimensions</h3>
              <dl className="c4pdp__specs">
                <SpecRow
                  label="Height"
                  value={dims.dheight ? `${dims.dheight} cm (approx.)` : null}
                />
                <SpecRow
                  label="Width"
                  value={dims.dwidth ? `${dims.dwidth} cm (approx.)` : null}
                />
                <SpecRow
                  label="Length"
                  value={dims.dlength ? `${dims.dlength} cm (approx.)` : null}
                />
                <SpecRow
                  label="Weight"
                  value={product.weight ? `${product.weight} g (approx.)` : null}
                />
                <SpecRow
                  label="Capacity"
                  value={
                    product.capacity &&
                    product.capacityMeasure &&
                    product.capacityMeasure !== "N/A"
                      ? `${product.capacity} ${product.capacityMeasure} (approx.)`
                      : null
                  }
                />
              </dl>
            </div>

            <div className="c4pdp__spec-card">
              <h3>Product details</h3>
              <dl className="c4pdp__specs">
                <SpecRow label="Brand" value="EGI" />
                <SpecRow label="Condition" value="Brand New" />
                <SpecRow label="Material" value={product.material} />
                <SpecRow label="Colour" value={product.colour} />
                <SpecRow label="Type" value={product.itemType} />
                <SpecRow label="Category" value={product.category} />
                <SpecRow label="Suitable for use" value={product.department} />
                <SpecRow label="Shape" value={product.shape} />
                <SpecRow
                  label="Indoor / Outdoor"
                  value={capitalise(product.indoorOutdoor)}
                />
                <SpecRow
                  label="Original / Reproduction"
                  value={product.originalReproduction}
                />
                <SpecRow label="Handmade" value={product.handmade} />
                <SpecRow label="Style" value={product.style} />
                <SpecRow label="Occasion" value={product.occasion} />
                <SpecRow label="Country" value="Sri Lanka" />
                <SpecRow
                  label="Additional part"
                  value={partSummary(product.itemRelatedParts)}
                />
                <SpecRow
                  label="Additional part"
                  value={partSummary(product.itemRelatedPartsTwo)}
                />
              </dl>
            </div>
          </div>

          {features.length ? (
            <div className="c4pdp__features">
              <h3>Features</h3>
              <ul>
                {features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}

      {active === "reviews" ? (
        <div
          className="c4pdp__panel-body"
          role="tabpanel"
          id="c4pdp-panel-reviews"
          aria-labelledby="c4pdp-tab-reviews"
        >
          {/* There is no reviews endpoint yet — this shows the product's own
              rating and an empty state until one exists. */}
          <div className="c4pdp__reviews-summary">
            <span className="c4pdp__reviews-score">
              {Number(product.rating) || 0}
              <small>/5</small>
            </span>
            <div>
              <span className="c4pdp__stars" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((n) => (
                  <span key={n} className={n <= (product.rating || 0) ? "is-on" : ""}>
                    ★
                  </span>
                ))}
              </span>
              <p className="c4pdp__muted">
                {reviewCount > 0
                  ? `Based on ${reviewCount} customer reviews.`
                  : "This product has no written reviews yet."}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
};

export default ProductTabs;
