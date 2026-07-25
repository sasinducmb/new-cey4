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
  },
  {
    title: "Handcrafted With Care",
    subtitle: "Ethically Made, Naturally Beautiful",
    text: "Every piece is crafted by skilled artisans using renewable, earth-friendly materials.",
    image: IMG,
  },
  {
    title: "From Nature To Your Home",
    subtitle: "Eco-Friendly Living Made Simple",
    text: "Shop clay, coir, and handmade essentials that are kind to the planet and built to last.",
    image: IMG,
  },
];

const HeroCarousel = () => {
  const [index, setIndex] = useState(0);
  const count = SLIDES.length;

  const goTo = useCallback((i) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), 6000);
    return () => clearInterval(timer);
  }, [count]);

  return (
    <div className="c4home">
      <div className="c4hero c4hero--full" role="region" aria-label="Featured">
        <div className="c4hero__viewport">
          <div
            className="c4hero__track"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {SLIDES.map((slide, i) => (
              <div className="c4hero__slide" key={i} aria-hidden={i !== index}>
                <div className="c4wide">
                  <div className="c4hero__inner">
                    <div className="c4hero__content">
                      <h1 className="c4hero__title">{slide.title}</h1>
                      <p className="c4hero__subtitle">{slide.subtitle}</p>
                      <p className="c4hero__text">{slide.text}</p>
                      <Link
                        className="c4hero__btn"
                        to={process.env.PUBLIC_URL + "/shop-grid-standard"}
                        tabIndex={i === index ? 0 : -1}
                      >
                        Shop Now
                      </Link>
                    </div>
                    <div className="c4hero__media">
                      <img src={slide.image} alt="" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="c4hero__dots">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              className={`c4hero__dot${i === index ? " is-active" : ""}`}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroCarousel;
