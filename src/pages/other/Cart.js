import { Fragment, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import SEO from "../../components/seo";
import LayoutOne from "../../layouts/LayoutOne";
import CartLineItem from "../../components/cart-redesign/CartLineItem";
import OrderSummary from "../../components/cart-redesign/OrderSummary";
import SelectionBar from "../../components/cart-redesign/SelectionBar";
import EmptyState from "../../components/cart-redesign/EmptyState";
import YouMayAlsoLike from "../../components/product-redesign/YouMayAlsoLike";
import {
  getLinePricing,
  getLineShipping,
} from "../../components/cart-redesign/pricing";
import {
  addToCart,
  decreaseQuantity,
  deleteFromCart,
} from "../../store/slices/cart-slice";
import { addToWishlist } from "../../store/slices/wishlist-slice";
import { useGetUserProfileQuery } from "../../store/slices/user-slice";

const Cart = () => {
  const dispatch = useDispatch();

  const currency = useSelector((state) => state.currency);
  const { cartItems } = useSelector((state) => state.cart);
  const { wishlistItems } = useSelector((state) => state.wishlist);
  const { data: profile } = useGetUserProfileQuery();

  const [isReseller, setIsReseller] = useState(false);
  const [selected, setSelected] = useState([]);
  const [promo, setPromo] = useState("");
  const [promoMessage, setPromoMessage] = useState(null);

  useEffect(() => {
    setIsReseller(profile?.user?.role === "reseller");
  }, [profile]);

  const ids = useMemo(
    () => cartItems.map((item) => item.cartItemId),
    [cartItems]
  );

  // Newly added lines start selected; removed ones drop out.
  useEffect(() => {
    setSelected((prev) => {
      const known = new Set(prev.filter((id) => ids.includes(id)));
      ids.forEach((id) => known.add(id));
      return [...known];
    });
  }, [ids.join(",")]); // eslint-disable-line react-hooks/exhaustive-deps

  /* Totals for the whole cart — this is what /checkout charges. */
  const totals = useMemo(() => {
    let itemsTotal = 0;
    let itemsDiscount = 0;
    let shipping = 0;

    cartItems.forEach((item) => {
      const pricing = getLinePricing(item, currency, isReseller);
      const qty = item.quantity || 1;
      const listUnit = pricing.unitWas ?? pricing.unitPrice;
      itemsTotal += listUnit * qty;
      itemsDiscount += (listUnit - pricing.unitPrice) * qty;
      shipping += getLineShipping(item, currency);
    });

    const estimatedTotal = itemsTotal - itemsDiscount + shipping;
    return { itemsTotal, itemsDiscount, shipping, estimatedTotal };
  }, [cartItems, currency, isReseller]);

  const itemCount = cartItems.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  const toggleAll = () =>
    setSelected(selected.length === ids.length ? [] : [...ids]);

  const toggleOne = (id) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id]
    );

  const deleteSelected = () =>
    selected.forEach((id) => dispatch(deleteFromCart(id)));

  const applyPromo = (e) => {
    e.preventDefault();
    if (!promo.trim()) return;
    // TODO: no promo/voucher endpoint exists yet. Post the code to it here
    // and replace this message with the server's response.
    setPromoMessage("Promo codes aren't available yet — check back soon.");
  };

  return (
    <Fragment>
      <SEO
        titleTemplate="Shopping Cart"
        description="Review the sustainable, eco-friendly products in your Cey4Hub basket."
      />

      <LayoutOne headerTop="visible">
        <main className="c4cart">
          <div className="c4wide">
            <nav className="c4cart__crumbs" aria-label="Breadcrumb">
              <Link to={process.env.PUBLIC_URL + "/"}>Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Shopping Cart</span>
            </nav>

            {cartItems && cartItems.length >= 1 ? (
              <div className="c4cart__layout">
                <section className="c4cart__main" aria-labelledby="c4cart-title">
                  <h1 className="c4cart__title" id="c4cart-title">
                    Your Cart ({itemCount} {itemCount === 1 ? "Item" : "Items"})
                  </h1>

                  <SelectionBar
                    allSelected={selected.length === ids.length && ids.length > 0}
                    someSelected={selected.length > 0}
                    selectedCount={selected.length}
                    onToggleAll={toggleAll}
                    onDeleteSelected={deleteSelected}
                  />

                  <ul className="c4cart__list">
                    {cartItems.map((item) => (
                      <CartLineItem
                        key={item.cartItemId}
                        item={item}
                        currency={currency}
                        pricing={getLinePricing(item, currency, isReseller)}
                        shipping={getLineShipping(item, currency)}
                        quantity={item.quantity}
                        selected={selected.includes(item.cartItemId)}
                        onToggleSelect={() => toggleOne(item.cartItemId)}
                        onIncrease={() =>
                          dispatch(addToCart({ ...item, quantity: 1 }))
                        }
                        onDecrease={() => dispatch(decreaseQuantity(item))}
                        onRemove={() => dispatch(deleteFromCart(item.cartItemId))}
                        onSaveForLater={() => dispatch(addToWishlist(item))}
                        savedForLater={wishlistItems.some(
                          (saved) => saved._id === item._id
                        )}
                      />
                    ))}
                  </ul>

                  <form className="c4cart__promo" onSubmit={applyPromo}>
                    <label htmlFor="c4cart-promo">Promo / Voucher Code:</label>
                    <input
                      id="c4cart-promo"
                      type="text"
                      value={promo}
                      onChange={(e) => {
                        setPromo(e.target.value);
                        setPromoMessage(null);
                      }}
                    />
                    <button type="submit" disabled={!promo.trim()}>
                      Apply
                    </button>
                  </form>
                  {promoMessage ? (
                    <p className="c4cart__promo-msg" role="status">
                      {promoMessage}
                    </p>
                  ) : null}
                </section>

                <OrderSummary
                  currency={currency}
                  items={cartItems}
                  itemsTotal={totals.itemsTotal}
                  itemsDiscount={totals.itemsDiscount}
                  shipping={totals.shipping}
                  estimatedTotal={totals.estimatedTotal}
                  checkoutDisabled={false}
                />
              </div>
            ) : (
              <EmptyState
                icon="pe-7s-cart"
                title="Your cart is empty"
                text="Once you add something you love, it will show up here."
                ctaLabel="Start shopping"
              />
            )}

            <YouMayAlsoLike excludeIds={cartItems.map((item) => item._id)} />
          </div>
        </main>
      </LayoutOne>
    </Fragment>
  );
};

export default Cart;
