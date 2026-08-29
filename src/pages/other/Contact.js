import { Fragment } from "react";
import { Link } from "react-router-dom";
import SEO from "../../components/seo";
import LayoutOne from "../../layouts/LayoutOne";
import IconBar from "../../components/newdesign/IconBar";
import ContactHero from "../../components/contact-redesign/ContactHero";
import SectionHeading from "../../components/contact-redesign/SectionHeading";
import ContactInfoCard from "../../components/contact-redesign/ContactInfoCard";
import ContactForm from "../../components/contact-redesign/ContactForm";
import MapSection from "../../components/contact-redesign/MapSection";
import BenefitsSection from "../../components/contact-redesign/BenefitsSection";

const Contact = () => (
  <Fragment>
    <SEO
      titleTemplate="Contact"
      description="Get in touch with Cey4Hub about sustainable goods, custom sourcing or eco-friendly living."
    />

    <LayoutOne headerTop="visible">
      <main className="c4con">
        <div className="c4wide">
          <nav className="c4con__crumbs" aria-label="Breadcrumb">
            <Link to={process.env.PUBLIC_URL + "/"}>Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Contact Us</span>
          </nav>
        </div>

        <ContactHero />

        {/* message section — info panel + form */}
        <section className="c4con__reach c4wide" aria-labelledby="c4con-reach-heading">
          <SectionHeading
            eyebrow="Drop us a message"
            lead="Connect with Us,"
            accent="We're here to Help"
            id="c4con-reach-heading"
          />

          <div className="c4con__reach-grid">
            <ContactInfoCard />
            <ContactForm />
          </div>
        </section>

        <MapSection />
        <BenefitsSection />

        {/* values icon bar, shared with the home page */}
        <IconBar />
      </main>
    </LayoutOne>
  </Fragment>
);

export default Contact;
