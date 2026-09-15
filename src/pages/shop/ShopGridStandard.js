import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import SEO from "../../components/seo";
import LayoutOne from "../../layouts/LayoutOne";
import useImageProtection from "../../hooks/use-image-protection";
import ShopHero from "../../components/shop-redesign/ShopHero";
import ShopFilters from "../../components/shop-redesign/ShopFilters";
import ShopToolbar from "../../components/shop-redesign/ShopToolbar";
import ShopProductGrid from "../../components/shop-redesign/ShopProductGrid";
import ShopPagination from "../../components/shop-redesign/ShopPagination";
import { getSortedProducts } from "../../helpers/product";
import { fetchProducts } from "../../store/slices/product-slice";
import { useGetCategoryQuery } from "../../store/slices/orderSlice";
import {
  PRODUCTS_PER_PAGE,
  MATERIAL_FILTERS,
  buildCategoryOptions,
} from "../../config/shop-filters";

const SHOP_PATH = process.env.PUBLIC_URL + "/shop-grid-standard";

const matchesMaterial = (product, option) => {
  if (!option) return true;
  const material = String(product.material || "").toLowerCase();
  if (!material) return false;
  return option.match.some((token) => material.includes(token));
};

const ShopGridStandard = () => {
  useImageProtection();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { page } = useParams();

  const { products, status } = useSelector((state) => state.product);
  const currency = useSelector((state) => state.currency);
  const {
    data: categories,
    isLoading: categoriesLoading,
    isError: categoriesError,
  } = useGetCategoryQuery();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [sortValue, setSortValue] = useState("default");
  const [priceRange, setPriceRange] = useState(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const gridRef = useRef(null);
  const currentPage = Math.max(parseInt(page, 10) || 1, 1);

  // Unchanged: the shop still loads its catalogue from /client/products.
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  /* The mobile bottom-bar category sheet navigates here carrying the chosen
     category in router state. Seed the existing filter from it, then drop
     the state so clearing the filter is not undone by a re-render or a
     back/forward navigation. */
  const incomingCategory = location.state?.category;
  useEffect(() => {
    if (!incomingCategory) return;
    setSelectedCategory(incomingCategory);
    navigate(location.pathname, { replace: true, state: null });
  }, [incomingCategory, navigate, location.pathname]);

  const allProducts = useMemo(
    () => (Array.isArray(products) ? products : []),
    [products]
  );

  const priceOf = (product) =>
    Number(product?.price?.basePrice ?? 0) * (currency.currencyRate || 1);

  /* Price bounds come from the catalogue itself, in the active currency. */
  const priceBounds = useMemo(() => {
    const prices = allProducts
      .map(priceOf)
      .filter((value) => Number.isFinite(value) && value > 0);
    if (!prices.length) return { min: 0, max: 100 };
    return {
      min: Math.floor(Math.min(...prices)),
      max: Math.ceil(Math.max(...prices)),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allProducts, currency.currencyRate]);

  useEffect(() => {
    setPriceRange({ min: priceBounds.min, max: priceBounds.max });
  }, [priceBounds.min, priceBounds.max]);

  const activeRange = priceRange || priceBounds;
  const priceTouched =
    activeRange.min > priceBounds.min || activeRange.max < priceBounds.max;

  /* Design category names resolved against whatever the API returned. */
  const categoryOptions = useMemo(() => {
    const list = !categoriesLoading && !categoriesError ? categories : [];
    return buildCategoryOptions(list).map((option) => ({
      ...option,
      count: option.value
        ? allProducts.filter((product) => {
            const values = Array.isArray(product.category)
              ? product.category
              : [product.category];
            return values.includes(option.value);
          }).length
        : 0,
    }));
  }, [categories, categoriesLoading, categoriesError, allProducts]);

  const materialOptions = useMemo(
    () =>
      MATERIAL_FILTERS.map((option) => ({
        ...option,
        count: allProducts.filter((product) => matchesMaterial(product, option))
          .length,
      })).filter((option) => option.count > 0),
    [allProducts]
  );

  /* ---------------------------------------------------------------- *
   * Filtering — all client-side over the products already in the store.
   * ---------------------------------------------------------------- */
  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    const material = MATERIAL_FILTERS.find((m) => m.id === selectedMaterial);

    let list = allProducts.filter((product) =>
      term ? String(product.name || "").toLowerCase().includes(term) : true
    );

    // Reuses the shared category filter helper, unchanged.
    if (selectedCategory) {
      list = getSortedProducts(list, "category", selectedCategory);
    }

    if (material) {
      list = list.filter((product) => matchesMaterial(product, material));
    }

    if (priceTouched) {
      list = list.filter((product) => {
        const value = priceOf(product);
        return value >= activeRange.min && value <= activeRange.max;
      });
    }

    if (minRating > 0) {
      list = list.filter((product) => Number(product.rating || 0) >= minRating);
    }

    const sorted = [...list];
    if (sortValue === "priceLowToHigh") {
      sorted.sort((a, b) => priceOf(a) - priceOf(b));
    } else if (sortValue === "priceHighToLow") {
      sorted.sort((a, b) => priceOf(b) - priceOf(a));
    } else if (sortValue === "nameAToZ") {
      sorted.sort((a, b) =>
        String(a.name || "").localeCompare(String(b.name || ""))
      );
    } else if (sortValue === "bestSelling") {
      sorted.sort((a, b) => Number(b.saleCount || 0) - Number(a.saleCount || 0));
    }
    return sorted;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    allProducts,
    searchTerm,
    selectedCategory,
    selectedMaterial,
    minRating,
    sortValue,
    priceTouched,
    activeRange.min,
    activeRange.max,
    currency.currencyRate,
  ]);

  /* ---------------------------------------------------------------- *
   * Pagination — 20 products per page.
   * ---------------------------------------------------------------- */
  const totalPages = Math.max(
    Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE),
    1
  );
  const safePage = Math.min(currentPage, totalPages);
  const offset = (safePage - 1) * PRODUCTS_PER_PAGE;
  const pageProducts = filteredProducts.slice(
    offset,
    offset + PRODUCTS_PER_PAGE
  );

  const goToPage = (next) => {
    if (next < 1 || next > totalPages || next === safePage) return;
    navigate(`${SHOP_PATH}/${next}`);
    if (gridRef.current) {
      gridRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  /* Any filter change puts the user back on page 1. */
  const resetToFirstPage = () => {
    if (currentPage !== 1) navigate(SHOP_PATH);
  };

  const withReset = (setter) => (value) => {
    setter(value);
    resetToFirstPage();
  };

  const handleCategoryChange = withReset((value) =>
    setSelectedCategory((prev) => (prev === value ? "" : value))
  );
  const handleMaterialChange = withReset((value) =>
    setSelectedMaterial((prev) => (prev === value ? "" : value))
  );
  const handleRatingChange = withReset(setMinRating);
  const handleSearchChange = withReset(setSearchTerm);
  const handlePriceChange = withReset(setPriceRange);

  const clearAll = () => {
    setSearchTerm("");
    setSelectedCategory("");
    setSelectedMaterial("");
    setMinRating(0);
    setSortValue("default");
    setPriceRange({ min: priceBounds.min, max: priceBounds.max });
    resetToFirstPage();
  };

  const activeCategory = categoryOptions.find(
    (option) => option.value === selectedCategory
  );
  const activeMaterial = MATERIAL_FILTERS.find(
    (option) => option.id === selectedMaterial
  );

  const chips = [
    searchTerm && {
      key: "search",
      label: `“${searchTerm}”`,
      onRemove: () => handleSearchChange(""),
    },
    activeCategory && {
      key: "category",
      label: activeCategory.label,
      onRemove: () => handleCategoryChange(selectedCategory),
    },
    activeMaterial && {
      key: "material",
      label: activeMaterial.label,
      onRemove: () => handleMaterialChange(selectedMaterial),
    },
    priceTouched && {
      key: "price",
      label: `${currency.currencySymbol}${activeRange.min.toFixed(0)} – ${
        currency.currencySymbol
      }${activeRange.max.toFixed(0)}`,
      onRemove: () =>
        handlePriceChange({ min: priceBounds.min, max: priceBounds.max }),
    },
    minRating > 0 && {
      key: "rating",
      label: `${minRating}★ & above`,
      onRemove: () => handleRatingChange(0),
    },
  ].filter(Boolean);

  const loading = status === "loading" && !allProducts.length;

  return (
    <Fragment>
      <SEO
        titleTemplate="Shop"
        description="Shop sustainable, eco-friendly handmade products from Cey4Hub — clay, coir, wooden and natural homeware delivered worldwide."
      />

      <LayoutOne headerTop="visible">
        <main className="c4shop">
          <div className="c4wide">
            <nav className="c4shop__crumbs" aria-label="Breadcrumb">
              <Link to={process.env.PUBLIC_URL + "/"}>Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Shop</span>
            </nav>

            <ShopHero
              onShopNow={() =>
                gridRef.current &&
                gridRef.current.scrollIntoView({ behavior: "smooth" })
              }
            />

            <div className="c4shop__layout" ref={gridRef}>
              <div
                className={
                  filtersOpen
                    ? "c4shop__sidebar-wrap c4shop__sidebar-wrap--open"
                    : "c4shop__sidebar-wrap"
                }
              >
                <button
                  type="button"
                  className="c4shop__sidebar-close"
                  onClick={() => setFiltersOpen(false)}
                  aria-label="Close filters"
                >
                  ×
                </button>
                <ShopFilters
                  categoryOptions={categoryOptions}
                  materialOptions={materialOptions}
                  selectedCategory={selectedCategory}
                  selectedMaterial={selectedMaterial}
                  minRating={minRating}
                  priceBounds={priceBounds}
                  priceRange={activeRange}
                  currencySymbol={currency.currencySymbol}
                  categoriesLoading={categoriesLoading}
                  activeCount={chips.length}
                  onCategoryChange={handleCategoryChange}
                  onMaterialChange={handleMaterialChange}
                  onRatingChange={handleRatingChange}
                  onPriceChange={handlePriceChange}
                  onClearAll={clearAll}
                />
              </div>

              <div className="c4shop__main">
                <ShopToolbar
                  searchTerm={searchTerm}
                  onSearchChange={handleSearchChange}
                  chips={chips}
                  from={filteredProducts.length ? offset + 1 : 0}
                  to={offset + pageProducts.length}
                  total={filteredProducts.length}
                  sortValue={sortValue}
                  onSortChange={setSortValue}
                  onOpenFilters={() => setFiltersOpen(true)}
                />

                <ShopProductGrid
                  products={pageProducts}
                  loading={loading}
                  perPage={PRODUCTS_PER_PAGE}
                  onClearAll={chips.length ? clearAll : null}
                />

                <ShopPagination
                  currentPage={safePage}
                  totalPages={totalPages}
                  onPageChange={goToPage}
                />
              </div>
            </div>
          </div>

          {filtersOpen ? (
            <button
              type="button"
              className="c4shop__scrim"
              aria-label="Close filters"
              onClick={() => setFiltersOpen(false)}
            />
          ) : null}
        </main>
      </LayoutOne>
    </Fragment>
  );
};

export default ShopGridStandard;
