import React, { useMemo, useState } from "react";
import AnotherLightbox from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";

/*
 * Resolves image paths for both Cloudinary URLs and old local backend paths.
 * Same rule the previous gallery used — the API response is unchanged.
 */
const resolveImage = (img) => {
  if (!img) return "";
  if (img.startsWith("http")) return img;
  return `${process.env.REACT_APP_BACKEND_URL}/${img.replace(/\\/g, "/")}`;
};

const VISIBLE_THUMBS = 4;

/*
 * Product gallery — large image with a thumbnail strip underneath and a
 * "+N More" tile that opens the lightbox.
 *
 * Image priority is unchanged: a selected variation image wins, then a
 * selected colour image, then the product's own images.
 */
const ProductGallery = ({ product, variationImage, colorImage }) => {
  const [active, setActive] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const slides = useMemo(() => {
    if (variationImage) return [{ src: resolveImage(variationImage) }];
    if (colorImage) return [{ src: resolveImage(colorImage) }];
    return [
      { src: resolveImage(product.mainImage) },
      ...(product.additionalImages || []).map((img) => ({
        src: resolveImage(img),
      })),
    ].filter((slide) => slide.src);
  }, [product.mainImage, product.additionalImages, variationImage, colorImage]);

  // A variation/colour swap collapses the gallery to one image.
  const current = Math.min(active, Math.max(slides.length - 1, 0));
  const thumbs = slides.slice(0, VISIBLE_THUMBS);
  const remaining = slides.length - thumbs.length;

  if (!slides.length) {
    return <div className="c4pdp__stage c4pdp__stage--empty" aria-hidden="true" />;
  }

  return (
    <div className="c4pdp__gallery">
      <button
        type="button"
        className="c4pdp__stage"
        onClick={() => setLightboxIndex(current)}
        aria-label={`Enlarge image of ${product.name}`}
      >
        <img src={slides[current].src} alt={product.name} />
        <span className="c4pdp__zoom" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor">
            <path d="M6.5 12a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11m4.9-.6a6.5 6.5 0 1 0-.7.7l3.5 3.5a.5.5 0 0 0 .7-.7zM6.5 3a.5.5 0 0 1 .5.5V6h2.5a.5.5 0 0 1 0 1H7v2.5a.5.5 0 0 1-1 0V7H3.5a.5.5 0 0 1 0-1H6V3.5a.5.5 0 0 1 .5-.5" />
          </svg>
        </span>
      </button>

      {slides.length > 1 ? (
        <div className="c4pdp__thumbs" role="list">
          {thumbs.map((slide, i) => (
            <button
              type="button"
              role="listitem"
              key={slide.src}
              className={
                i === current ? "c4pdp__thumb c4pdp__thumb--active" : "c4pdp__thumb"
              }
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1} of ${slides.length}`}
              aria-current={i === current}
            >
              <img src={slide.src} alt="" loading="lazy" />
            </button>
          ))}

          {remaining > 0 ? (
            <button
              type="button"
              className="c4pdp__thumb c4pdp__thumb--more"
              onClick={() => setLightboxIndex(VISIBLE_THUMBS)}
            >
              + {remaining} More
            </button>
          ) : null}
        </div>
      ) : null}

      <AnotherLightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={slides}
        plugins={[Thumbnails, Zoom, Fullscreen]}
      />
    </div>
  );
};

export default ProductGallery;
