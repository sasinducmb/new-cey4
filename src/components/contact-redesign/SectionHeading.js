import PropTypes from "prop-types";

/*
 * The repeated section header used across the contact page: a pale green
 * pill above a two-tone heading whose second half is picked out in green.
 * Mirrors the About page header so both pages read as one system.
 */
const SectionHeading = ({ eyebrow, lead, accent, align = "center", id }) => (
  <header className={`c4con__head c4con__head--${align}`}>
    <span className="c4con__pill">{eyebrow}</span>
    <h2 className="c4con__heading" id={id}>
      {lead} <span className="c4con__heading-accent">{accent}</span>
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
