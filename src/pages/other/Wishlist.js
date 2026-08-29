import { Fragment, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import SEO from "../../components/seo";
import LayoutOne from "../../layouts/LayoutOne";
import CartLineItem from "../../components/cart-redesign/CartLineItem";
import SelectionBar from "../../components/cart-redesign/SelectionBar";
import EmptyState from "../../components/cart-redesign/EmptyState";
import YouMayAlsoLike from "../../components/product-redesign/YouMayAlsoLike";
import {
  getLinePricing,
  getLineShipping,
} from "../../components/cart-redesign/pricing";
import { addToCart } from "../../store/slices/cart-slice";
import {
  deleteFromWishlist,
  deleteAllFromWishlist,
} from "../../store/slices/wishlist-slice";
import { useGetUserProfileQuery } from "../../store/slices/user-slice";

const SORTS = [
  { value: "recent", label: "Recently Added" },
  { value: "priceLowToHigh", label: "Price: Low to High" },
  { value: "priceHighToLow", label: "Price: High to Low" },
  { value: "nameAToZ", label: "Name: A to Z" },
];

const Wishlist = () => {
  const dispatch = useDispatch();

  const currency = useSelector((state) => state.currency);
  const { wishlistItems } = useSelector((state) => state.wishlist);
  const { cartItems } = useSelector((state) => state.cart);
  const { data: profile } = useGetUserProfileQuery();

  const [isReseller, setIsReseller] = useState(false);
  const [selected, setSelected] = useState([]);
  const [sort, setSort] = useState("recent");
  const [quantities, setQuantities] = useState({});

  useEffect(() => {
    setIsReseller(profile?.user?.role === "reseller");
  }, [profile]);

  const ids = useMemo(
    () => wishlistItems.map((item) => item._id),
    [wishlistItems]
  );

  useEffect(() => {
    setSelected((prev) => {
      const known = new Set(prev.filter((id) => ids.includes(id)));
      ids.forEach((id) => known.add(id));
      return [...known];
    });
  }, [ids.join(",")]); // eslint-disable-line react-hooks/exhaustive-deps

  const priceOf = (item) =>
    getLinePricing(item, currency, isReseller).unitPrice;

  const sortedItems = useMemo(() => {
    // "Recently Added" is the stored order, newest last — so reversed.
    const list = [...wishlistItems].reverse();
    if (sort === "priceLowToHigh") return list.sort((a, b) => priceOf(a) - priceOf(b));
    if (sort === "priceHighToLow") return list.sort((a, b) => priceOf(b) - priceOf(a));
    if (sort === "nameAToZ")
      return list.sort((a, b) =>
        String(a.name || "").localeCompare(String(b.name || ""))
      );
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wishlistItems, sort, currency, isReseller]);

  /* Items currently discounted — the only price-drop signal the API gives. */
  const onSale = wishlistItems.filter((item) => Number(item.discount) > 0);

  const getQty = (id) => quantities[id] || 1;
  const setQty = (id, next) =>
    setQuantities((prev) => ({ ...prev, [id]: Math.max(next, 1) }));

  const toggleAll = () =>
    setSelected(selected.length === ids.length ? [] : [...ids]);

  const toggleOne = (id) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id]
    );

  const deleteSelected = () =>
    selected.forEach((id) => dispatch(deleteFromWishlist(id)));

  const addAllToCart = () =>
    wishlistItems
      .filter((item) => item.stock && item.stock > 0 && !item.affiliateLink)
      .forEach((item) =>
        dispatch(addToCart({ ...item, quantity: getQty(item._id) }))
      );

  const renderAction = (item) => {
    const inCart = cartItems.find((cartItem) => cartItem._id === item._id);

    if (item.affiliateLink) {
      return (
        <a
          className="c4cart__pill"
          href={item.affiliateLink}
          rel="noopener noreferrer"
          target="_blank"
        >
          Buy Now
        </a>
      );
    }
    if (item.variation && item.variation.length >= 1) {
      return (
        <Link
          className="c4cart__pill"
          to={`${process.env.PUBLIC_URL}/product/${item._id}`}
        >
          Select Option
        </Link>
      );
    }
    if (!item.stock || item.stock <= 0) {
      return (
        <button type="button" className="c4cart__pill" disabled>
          Out of Stock
        </button>
      );
    }
    return (
      <button
        type="button"
        className={inCart ? "c4cart__pill is-added" : "c4cart__pill"}
        onClick={() =>
          dispatch(addToCart({ ...item, quantity: getQty(item._id) }))
        }
      >
        {inCart ? "Added" : "Add To Cart"}
      </button>
    );
  };

  return (
    <Fragment>
      <SEO
        titleTemplate="Wishlist"
        description="The sustainable, eco-friendly products you have saved at Cey4Hub."
      />

      <LayoutOne headerTop="visible">
        <main className="c4cart">
          <div className="c4wide">
            <nav className="c4cart__crumbs" aria-label="Breadcrumb">
              <Link to={process.env.PUBLIC_URL + "/"}>Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Wishlist</span>
            </nav>

            {wishlistItems && wishlistItems.length >= 1 ? (
              <section className="c4cart__wide" aria-labelledby="c4wish-title">
                <div className="c4cart__head">
                  <h1 className="c4cart__title" id="c4wish-title">
                    My Wishlist ({wishlistItems.length}{" "}
                    {wishlistItems.length === 1 ? "Item" : "Items"})
                  </h1>

                  <div className="c4cart__head-actions">
                    <label className="c4cart__sort">
                      <span className="sr-only">Sort wishlist</span>
                      <select
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                      >
                        {SORTS.map((option) => (
                          <option key={option.value} value={option.value}>
                            Sort: {option.label}
                          </option>
                        ))}
                      </select>
                    </label>
                    <button
                      type="button"
                      className="c4cart__btn c4cart__btn--mint"
                      onClick={addAllToCart}
                    >
                      Add All To Cart
                    </button>
                    <button
                      type="button"
                      className="c4cart__btn c4cart__btn--outline"
                      onClick={() => dispatch(deleteAllFromWishlist())}
                    >
                      Clear Wishlist
                    </button>
                  </div>
                </div>

                {onSale.length > 0 ? (
                  <div className="c4cart__alert">
                    <div>
                      <strong>Price Drop Alert!</strong>
                      <p>
                        {onSale.length}{" "}
                        {onSale.length === 1 ? "item is" : "items are"} on sale
                        right now.
                      </p>
                    </div>
                    <Link
                      className="c4cart__btn c4cart__btn--mint"
                      to={process.env.PUBLIC_URL + "/shop-grid-standard"}
                    >
                      View Offers
                    </Link>
                  </div>
                ) : null}

                <SelectionBar
                  allSelected={selected.length === ids.length && ids.length > 0}
                  someSelected={selected.length > 0}
                  selectedCount={selected.length}
                  onToggleAll={toggleAll}
                  onDeleteSelected={deleteSelected}
                />

                <ul className="c4cart__list">
                  {sortedItems.map((item) => (
                    <CartLineItem
                      key={item._id}
                      item={item}
                      currency={currency}
                      pricing={getLinePricing(item, currency, isReseller)}
                      shipping={getLineShipping(item, currency)}
                      quantity={getQty(item._id)}
                      selected={selected.includes(item._id)}
                      onToggleSelect={() => toggleOne(item._id)}
                      onIncrease={() => setQty(item._id, getQty(item._id) + 1)}
                      onDecrease={() => setQty(item._id, getQty(item._id) - 1)}
                      onRemove={() => dispatch(deleteFromWishlist(item._id))}
                      action={renderAction(item)}
                    />
                  ))}
                </ul>
              </section>
            ) : (
              <EmptyState
                icon="pe-7s-like"
                title="Your wishlist is empty"
                text="Tap the heart on any product to save it for later."
                ctaLabel="Browse products"
              />
            )}

            <YouMayAlsoLike excludeIds={ids} />
          </div>
        </main>
      </LayoutOne>
    </Fragment>
  );
};

export default Wishlist;
