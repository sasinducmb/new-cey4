import PropTypes from "prop-types";

/*
 * The repeated section header: a pale green pill above a two-tone
 * heading whose second half is picked out in green.
 */
const SectionHeading = ({ eyebrow, lead, accent, align = "center", id }) => (
  <header className={`c4abt__head c4abt__head--${align}`}>
    <span className="c4abt__pill">{eyebrow}</span>
    <h2 className="c4abt__heading" id={id}>
      {lead} <span className="c4abt__heading-accent">{accent}</span>
    </h2>
  </header>
);

SectionHeading.propTypes = {
  eyebrow: PropTypes.string.isRequired,
  lead: PropTypes.string.isRequired,
  accent: PropTypes.string.isRequired,
  align: PropTypes.oneOf(["center", "start"]),
  id: PropTypes.string,
};

export default SectionHeading;
