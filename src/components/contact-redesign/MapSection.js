import GoogleMap from "../google-map";
import SectionHeading from "./SectionHeading";

/* Same coordinates the previous page passed to GoogleMap. */
const LAT = 51.607018;
const LNG = -0.275863;

const MapSection = () => (
  <section className="c4con__map-section c4wide" aria-labelledby="c4con-map-heading">
    <SectionHeading
      eyebrow="Find us easily"
      lead="Use the map below,"
      accent="Connect with us in person"
      id="c4con-map-heading"
    />

    <div className="c4con__map">
      <GoogleMap lat={LAT} lng={LNG} />
      <a
        className="c4con__map-link"
        href={`https://www.google.com/maps/search/?api=1&query=${LAT},${LNG}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Open in Maps
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3" />
        </svg>
      </a>
    </div>
  </section>
);

export default MapSection;
