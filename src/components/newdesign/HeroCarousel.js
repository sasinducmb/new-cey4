import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";

const IMG_DIR = process.env.PUBLIC_URL + "/assets/img/home/christmas";
const SHOP_URL = process.env.PUBLIC_URL + "/shop-grid-standard";

/*
 * Hero carousel — 3 Christmas banners.
 * Each banner already carries its own headline and "Shop Now" button in the
 * artwork, so a slide is just the image, and the whole slide links to the
 * shop. The alt text repeats the banner copy for screen readers and SEO.
 * Images are 2172x724 (3:1); "-sm" copies (1100px) serve phones.
 */
const SLIDES = [
  {
    image: "slide-1",
    label: "Eco-Friendly Christmas Gifts",
    alt: "Cey4Hub Eco-Friendly Christmas Gifts: handmade, sustainable, locally made bags, wooden trays and coconut-shell homeware. Shop now.",
  },
  {
    image: "slide-2",
    label: "Celebrate a Sustainable Christmas",
    alt: "Celebrate a Sustainable Christmas: eco-friendly gifts, handmade crafts and conscious living essentials. Shop now.",
  },
  {
    image: "slide-3",
    label: "Handcrafted Gifts for a Greener Christmas",
    alt: "Handcrafted Gifts for a Greener Christmas: hand-painted vases, coir, tote bags and brushes, sustainable and locally made. Shop now.",
  },
];

const AUTOPLAY_MS = 6000;

const HeroCarousel = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = SLIDES.length;

  const goTo = useCallback(
    (i) => setIndex(((i % count) + count) % count),
    [count]
  );
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (paused) return undefined;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return undefined;

    const timer = setInterval(
      () => setIndex((i) => (i + 1) % count),
      AUTOPLAY_MS
    );
    return () => clearInterval(timer);
  }, [count, paused]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  return (
    <div className="c4home">
      <section
        className="c4hero c4hero--full"
        aria-roledescription="carousel"
        aria-label="Christmas collections"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onKeyDown={onKeyDown}
      >
        <div className="c4hero__viewport">
          <div
            className="c4hero__track"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {SLIDES.map((slide, i) => {
              const isActive = i === index;
              return (
                <div
                  className="c4hero__slide"
                  key={i}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${count}`}
                  aria-hidden={!isActive}
                >
                  <Link
                    className="c4hero__banner"
                    to={SHOP_URL}
                    tabIndex={isActive ? 0 : -1}
                  >
                    <img
                      src={`${IMG_DIR}/${slide.image}.jpg`}
                      srcSet={`${IMG_DIR}/${slide.image}-sm.jpg 1100w, ${IMG_DIR}/${slide.image}.jpg 2172w`}
                      sizes="100vw"
                      alt={slide.alt}
                      width="2172"
                      height="724"
                      loading={i === 0 ? "eager" : "lazy"}
                      fetchpriority={i === 0 ? "high" : undefined}
                      decoding="async"
                    />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          className="c4hero__arrow c4hero__arrow--prev"
          aria-label="Previous slide"
          onClick={prev}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>
        <button
          type="button"
          className="c4hero__arrow c4hero__arrow--next"
          aria-label="Next slide"
          onClick={next}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>

        <div className="c4hero__dotbar">
          <div className="c4hero__dots" role="tablist" aria-label="Choose slide">
              {SLIDES.map((slide, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  className={`c4hero__dot${i === index ? " is-active" : ""}`}
                  aria-label={slide.label}
                  aria-selected={i === index}
                  onClick={() => goTo(i)}
                />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroCarousel;
