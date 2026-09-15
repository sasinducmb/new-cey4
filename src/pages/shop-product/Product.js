import React, { Fragment, useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import SEO from "../../components/seo";
import LayoutOne from "../../layouts/LayoutOne";
import useImageProtection from "../../hooks/use-image-protection";
import NewsletterBar from "../../components/newdesign/NewsletterBar";
import ProductGallery from "../../components/product-redesign/ProductGallery";
import ProductPurchasePanel from "../../components/product-redesign/ProductPurchasePanel";
import ProductTabs from "../../components/product-redesign/ProductTabs";
import YouMayAlsoLike from "../../components/product-redesign/YouMayAlsoLike";
import { getDiscountPrice } from "../../helpers/product";
import {
  useGetVariationByProductQuery,
  useGetVariationQuery,
  useGetUserProfileQuery,
} from "../../store/slices/user-slice";

const Product = () => {
  useImageProtection();
  const { id } = useParams();

  const { products, status } = useSelector((state) => state.product);
  const currency = useSelector((state) => state.currency);
  const { cartItems } = useSelector((state) => state.cart);
  const { wishlistItems } = useSelector((state) => state.wishlist);

  const product = products.find((item) => item._id === id);

  // Unchanged queries: all variations, this product's colour variations,
  // and the profile used to decide reseller pricing.
  const { data: variations } = useGetVariationQuery();
  const { data: variationData } = useGetVariationByProductQuery(id);
  const { data: profile } = useGetUserProfileQuery();

  const [isReseller, setIsReseller] = useState(false);
  const [variationImage, setVariationImage] = useState(null);
  const [colorImage, setColorImage] = useState(null);
  const [activeTab, setActiveTab] = useState("description");
  const tabsRef = useRef(null);

  useEffect(() => {
    setIsReseller(profile?.user?.role === "reseller");
  }, [profile]);

  // Reset the gallery when navigating between products.
  useEffect(() => {
    setVariationImage(null);
    setColorImage(null);
    setActiveTab("description");
  }, [id]);

  // Same filter and ordering the page used before.
  const productVariation = Array.isArray(variations)
    ? variations
        .filter((item) => item.productId?._id === id)
        .sort((a, b) => a.itemQty - b.itemQty)
    : [];

  if (!product) {
    return (
      <LayoutOne headerTop="visible">
        <main className="c4pdp">
          <div className="c4wide">
            <div className="c4pdp__missing">
              <h1>
                {status === "loading" ? "Loading product…" : "Product not found"}
              </h1>
              {status !== "loading" ? (
                <Link
                  className="c4pdp__btn c4pdp__btn--primary"
                  to={process.env.PUBLIC_URL + "/shop-grid-standard"}
                >
                  Back to shop
                </Link>
              ) : null}
            </div>
          </div>
        </main>
      </LayoutOne>
    );
  }

  const wishlistItem = wishlistItems.find((item) => item._id === product._id);

  // Pricing rules carried over unchanged.
  const discountedPrice = getDiscountPrice(
    product.price.basePrice,
    product.discount
  );
  const isResellerPrice =
    isReseller && product.resellerPrice
      ? product.price.basePrice - product.resellerPrice
      : product.price.basePrice;
  const finalProductPrice = +(isResellerPrice * currency.currencyRate).toFixed(2);
  const finalDiscountedPrice = +(
    (isReseller ? isResellerPrice : discountedPrice) * currency.currencyRate
  ).toFixed(2);

  // No reviews endpoint yet; read a count only if the API ever sends one.
  const reviewCount =
    Number(product.reviewCount ?? product.reviews?.length ?? 0) || 0;

  const goToReviews = () => {
    setActiveTab("reviews");
    if (tabsRef.current) {
      tabsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <Fragment>
      <SEO
        titleTemplate={product.name}
        description={
          String(product.shortDescription || "")
            .replace(/<[^>]*>/g, "")
            .slice(0, 160) || "Sustainable, handmade eco-friendly products."
        }
      />

      <LayoutOne headerTop="visible">
        <main className="c4pdp">
          <div className="c4wide">
            <nav className="c4pdp__crumbs" aria-label="Breadcrumb">
              <Link to={process.env.PUBLIC_URL + "/"}>Home</Link>
              <span aria-hidden="true">/</span>
              <Link to={process.env.PUBLIC_URL + "/shop-grid-standard"}>Shop</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{product.name}</span>
            </nav>

            <div className="c4pdp__top">
              <ProductGallery
                product={product}
                variationImage={variationImage}
                colorImage={colorImage}
              />

              <ProductPurchasePanel
                product={product}
                currency={currency}
                discountedPrice={discountedPrice}
                finalProductPrice={finalProductPrice}
                finalDiscountedPrice={finalDiscountedPrice}
                cartItems={cartItems}
                wishlistItem={wishlistItem}
                productVariation={productVariation}
                colorVariation={variationData ? variationData.colors : []}
                onVariationClick={setVariationImage}
                onColorClick={setColorImage}
                reviewCount={reviewCount}
                onSeeReviews={goToReviews}
              />
            </div>

            <div ref={tabsRef}>
              <ProductTabs
                product={product}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                reviewCount={reviewCount}
              />
            </div>

            <YouMayAlsoLike product={product} />
          </div>
        </main>

        <NewsletterBar />
      </LayoutOne>
    </Fragment>
  );
};

export default Product;
