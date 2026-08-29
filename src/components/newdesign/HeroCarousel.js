import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";

const IMG = process.env.PUBLIC_URL + "/assets/img/home/hero-products.png";

/*
 * Hero carousel — 3 slides.
 * Slide 1 mirrors the provided banner (Group 1597883289). Slides 2 & 3 reuse
 * the same product artwork with alternate taglines as placeholders; swap
 * `image` / copy here when the next slide artwork is provided.
 */
const SLIDES = [
  {
    title: "Welcome to Cey4Hub",
    subtitle: "Your Sustainable Shopping Destination",
    text: "Discover Sustainability, Embrace Growth. Your Eco-Friendly Home for Conscious Shopping.",
    image: IMG,
    alt: "A collection of handcrafted clay, coir, wooden and woven eco-friendly homeware",
  },
  {
    title: "Handcrafted With Care",
    subtitle: "Ethically Made, Naturally Beautiful",
    text: "Every piece is crafted by skilled artisans using renewable, earth-friendly materials.",
    image: IMG,
    alt: "Artisan-made vases, carvings, brushes and baskets made from natural materials",
  },
  {
    title: "From Nature To Your Home",
    subtitle: "Eco-Friendly Living Made Simple",
    text: "Shop clay, coir, and handmade essentials that are kind to the planet and built to last.",
    image: IMG,
    alt: "Clay pots, coir brushes and handmade homeware arranged together",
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
        aria-label="Featured collections"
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
                  <div className="c4wide c4wide--hero">
                    <div className="c4hero__inner">
                      <div className="c4hero__content">
                        <p className="c4hero__eyebrow">{slide.subtitle}</p>
                        <h1 className="c4hero__title">{slide.title}</h1>
                        <p className="c4hero__text">{slide.text}</p>
                        <Link
                          className="c4hero__btn"
                          to={process.env.PUBLIC_URL + "/shop-grid-standard"}
                          tabIndex={isActive ? 0 : -1}
                        >
                          Shop Now
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M5 12h13M13 6l6 6-6 6" />
                          </svg>
                        </Link>
                      </div>
                      <div className="c4hero__media">
                        <img
                          src={slide.image}
                          alt={isActive ? slide.alt : ""}
                          width="1400"
                          height="549"
                          loading={i === 0 ? "eager" : "lazy"}
                          decoding="async"
                        />
                      </div>
                    </div>
                  </div>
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
          <div className="c4wide c4wide--hero">
            <div className="c4hero__dots" role="tablist" aria-label="Choose slide">
              {SLIDES.map((slide, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  className={`c4hero__dot${i === index ? " is-active" : ""}`}
                  aria-label={slide.title}
                  aria-selected={i === index}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroCarousel;
