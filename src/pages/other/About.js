import { Fragment } from "react";
import { Link } from "react-router-dom";
import SEO from "../../components/seo";
import LayoutOne from "../../layouts/LayoutOne";
import AboutHero from "../../components/about-redesign/AboutHero";
import WhoWeAre from "../../components/about-redesign/WhoWeAre";
import PillarsSection from "../../components/about-redesign/PillarsSection";
import ReviewsSection from "../../components/about-redesign/ReviewsSection";
import WhyChooseUs from "../../components/about-redesign/WhyChooseUs";

const About = () => (
  <Fragment>
    <SEO
      titleTemplate="About us"
      description="Cey4Hub is a sustainability-focused marketplace for eco-friendly, ethically sourced products."
    />

    <LayoutOne headerTop="visible">
      <main className="c4abt">
        <div className="c4wide">
          <nav className="c4abt__crumbs" aria-label="Breadcrumb">
            <Link to={process.env.PUBLIC_URL + "/"}>Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">About Us</span>
          </nav>
        </div>

        <AboutHero />
        <WhoWeAre />
        <PillarsSection />
        <ReviewsSection />
        <WhyChooseUs />
      </main>
    </LayoutOne>
  </Fragment>
);

export default About;
