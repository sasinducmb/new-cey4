import React from "react";

const IMG = process.env.PUBLIC_URL + "/assets/img/home/bar/";

const ICONS = [
  { src: "bar-1.png", label: "Eco Friendly" },
  { src: "bar-2.png", label: "Recyclable" },
  { src: "bar-3.png", label: "Handmade" },
  { src: "bar-4.png", label: "Natural Materials" },
  { src: "bar-5.png", label: "Sustainable Living" },
  { src: "bar-6.png", label: "Non-Toxic" },
  { src: "bar-7.png", label: "Planet Positive" },
];

/*
 * Trust/value icon bar — slowly scrolls right-to-left in an infinite loop.
 * The icon set is rendered twice so the translateX(-50%) loop is seamless.
 */
const IconBar = () => {
  const set = ICONS.concat(ICONS); // duplicate for a seamless marquee
  return (
    <div className="c4home">
      <div className="c4wide">
        <section className="c4bar" aria-label="Our values">
          <div className="c4bar__track">
            {set.map((icon, i) => (
              <div className="c4bar__item" key={i} aria-hidden={i >= ICONS.length}>
                <img src={IMG + icon.src} alt={icon.label} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default IconBar;
