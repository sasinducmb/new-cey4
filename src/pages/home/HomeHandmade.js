import { Fragment } from "react";
import SEO from "../../components/seo";
import LayoutOne from "../../layouts/LayoutOne";
import HeroCarousel from "../../components/newdesign/HeroCarousel";
import ShopByCategory from "../../components/newdesign/ShopByCategory";
import StatsBanner from "../../components/newdesign/StatsBanner";
import NewArrivals from "../../components/newdesign/NewArrivals";
import MostPopular from "../../components/newdesign/MostPopular";
import MoreToLove from "../../components/newdesign/MoreToLove";
import IconBar from "../../components/newdesign/IconBar";
import NewsletterBar from "../../components/newdesign/NewsletterBar";
import useImageProtection from "../../hooks/use-image-protection";

const HomeHandmade = () => {
  useImageProtection();

  return (
    <Fragment>
      <SEO
        titleTemplate="Online store"
        description=""
      />
      <LayoutOne headerTop="visible">
        {/* hero carousel */}
        <HeroCarousel />
        {/* shop by category */}
        <ShopByCategory />
        {/* stats + bulk / premium */}
        <StatsBanner />
        {/* new arrivals (backend products) */}
        <NewArrivals />
        {/* most popular (backend products) */}
        <MostPopular />
        {/* more to love (backend products) */}
        <MoreToLove />
        {/* values icon bar (auto-scrolling) */}
        <IconBar />
        {/* newsletter */}
        <NewsletterBar />

      </LayoutOne>
    </Fragment>
  );
};

export default HomeHandmade;
