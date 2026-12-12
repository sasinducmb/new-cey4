import { Fragment, useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loadStripe } from "@stripe/stripe-js";
import cogoToast from "cogo-toast";
import SEO from "../../components/seo";
import LayoutOne from "../../layouts/LayoutOne";
import NewsletterBar from "../../components/newdesign/NewsletterBar";
import Field from "../../components/checkout-redesign/Field";
import DeliveryMethods from "../../components/checkout-redesign/DeliveryMethods";
import PaymentMethods from "../../components/checkout-redesign/PaymentMethods";
import CheckoutSummary from "../../components/checkout-redesign/CheckoutSummary";
import ProcessingOverlay from "../../components/checkout-redesign/ProcessingOverlay";
import {
  getCheckoutTotals,
  getDeliveryQuotes,
  DELIVERY_OPTIONS,
} from "../../components/checkout-redesign/totals";
import {
  useCreateOrderMutation,
  useCreatePaymentSessionMutation,
} from "../../store/slices/orderSlice";
import { deleteAllFromCart } from "../../store/slices/cart-slice";
import {
  useGetUserProfileQuery,
  useUpdateUserProfileMutation,
} from "../../store/slices/user-slice";

const EMPTY_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address1: "",
  address2: "",
  address3: "",
  address4: "",
  postalCode: "",
  country: "United Kingdom",
  orderNotes: "",
};

const Checkout = () => {
  const dispatch = useDispatch();
  const { id, itemQuantity } = useParams();

  const { products } = useSelector((state) => state.product);
  const currency = useSelector((state) => state.currency);
  const { cartItems } = useSelector((state) => state.cart);

  const { data: profile } = useGetUserProfileQuery();
  const [createOrder, { isLoading: isOrderLoading }] = useCreateOrderMutation();
  const [createPaymentSession, { isLoading: isPaymentLoading }] =
    useCreatePaymentSessionMutation();
  const [updateUserProfile] = useUpdateUserProfileMutation();

  const user = profile?.user;
  const isLoggedIn = !!user?._id;
  const isReseller = user?.role === "reseller";

  const [form, setForm] = useState(EMPTY_FORM);
  const [deliveryOption, setDeliveryOption] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [useAccountAddress, setUseAccountAddress] = useState(true);
  const [saveAddress, setSaveAddress] = useState(false);
  const [step, setStep] = useState("shipping");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [billingSame, setBillingSame] = useState(true);
  const [billing, setBilling] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [emailUpdates, setEmailUpdates] = useState(true);
  const [createAccount, setCreateAccount] = useState(false);

  /* Prefill from the signed-in profile. The User record holds name, email,
     phone, city, state and country — there is no saved-address book yet. */
  useEffect(() => {
    if (!user) return;
    const [first, ...rest] = String(user.name || "").split(" ");
    setForm((prev) => ({
      ...prev,
      firstName: prev.firstName || first || "",
      lastName: prev.lastName || rest.join(" "),
      email: prev.email || user.email || "",
      phone: prev.phone || user.phoneNumber || "",
      address3: prev.address3 || user.city || "",
      address4: prev.address4 || user.state || "",
      country: user.country || prev.country,
    }));
  }, [user]);

  /* Buying a single product straight from its page keeps that product as
     the whole order; otherwise the order is the cart. */
  const singleProduct = id ? products.find((item) => item._id === id) : null;
  const orderItems = useMemo(() => {
    if (id && singleProduct) {
      return [{ ...singleProduct, quantity: Number(itemQuantity) || 1 }];
    }
    return cartItems;
  }, [id, singleProduct, itemQuantity, cartItems]);

  const totals = useMemo(
    () => getCheckoutTotals(orderItems, currency, isReseller, deliveryOption),
    [orderItems, currency, isReseller, deliveryOption]
  );
  const deliveryQuotes = useMemo(
    () => getDeliveryQuotes(orderItems, currency, isReseller),
    [orderItems, currency, isReseller]
  );
  const deliveryLabel = DELIVERY_OPTIONS.find(
    (option) => option.value === deliveryOption
  )?.label;

  const set = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const setBill = (key) => (e) =>
    setBilling((prev) => ({ ...prev, [key]: e.target.value }));

  const hasItems = orderItems.length > 0;

  /* Same payload the order endpoint has always received. */
  const buildOrderData = () => {
    // billingInfo and deliveryInfo are separate on the order; they match
    // unless the customer entered a different billing address.
    const bill = billingSame ? form : { ...billing, email: form.email };

    const customerDetails = {
      firstName: bill.firstName || form.firstName,
      lastName: bill.lastName || form.lastName,
      companyName: "",
      country: bill.country,
      streetAddress: bill.address1,
      apartment: bill.address2,
      city: bill.address3,
      state: bill.address4,
      postalCode: bill.postalCode,
      phone: bill.phone || form.phone,
      email: form.email,
      orderNotes: form.orderNotes,
    };

    const deliveryDetails = {
      DeliveryFullName: `${form.firstName} ${form.lastName}`.trim(),
      DeliveryStreetAddress: form.address1,
      DeliveryApartment: form.address2,
      DeliveryCity: form.address3,
      DeliveryState: form.address4,
      DeliveryPostalCode: form.postalCode,
      DeliveryPhone: form.phone,
      DeliveryEmail: form.email,
      DeliveryOrderNotes: form.orderNotes,
    };

    return {
      user: user?._id,
      items: orderItems.map((item) => ({
        product: item._id,
        variation: item.selectedVariation?._id,
        quantity: item.quantity,
      })),
      // The server re-prices the order from the database; this is only used
      // to flag a mismatch (e.g. a price changed while the item sat in the cart).
      overallTotal: totals.total,
      deliveryOption,
      billingInfo: customerDetails,
      deliveryInfo: deliveryDetails,
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!hasItems) return;
    setSubmitting(true);

    if (saveAddress && isLoggedIn) {
      // Only the address fields the User model actually holds.
      try {
        await updateUserProfile({
          userId: user._id,
          updatedData: {
            city: form.address3,
            state: form.address4,
            country: form.country,
            phoneNumber: form.phone,
          },
        }).unwrap();
      } catch (err) {
        cogoToast.warn("Could not save the address to your account.", {
          position: "bottom-left",
        });
      }
    }

    try {
      const orderData = buildOrderData();
      const response = await createOrder(orderData).unwrap();

      if (!response.message) {
        setSubmitting(false);
        cogoToast.error("Order creation failed. Please try again.", {
          position: "bottom-left",
        });
        return;
      }

      const stripe = await loadStripe(process.env.REACT_APP_STRIP_PK);
      // The amount charged is the order total stored on the server.
      const paymentIdResponse = await createPaymentSession({
        orderId: response.orderId,
      }).unwrap();

      const session = paymentIdResponse.id;
      if (!session) {
        setSubmitting(false);
        cogoToast.error("Payment session creation failed.", {
          position: "bottom-left",
        });
        return;
      }

      localStorage.setItem("orderId", response.orderId);
      dispatch(deleteAllFromCart());
      stripe.redirectToCheckout({ sessionId: session });
    } catch (err) {
      setSubmitting(false);
      console.error("Failed to create order:", err);
      cogoToast.error(
        err?.data?.message || "Something went wrong. Please try again.",
        { position: "bottom-left" }
      );
    }
  };

  const processing = submitting || isOrderLoading || isPaymentLoading;

  /* ---------------------------------------------------------------- *
   * Shared blocks
   * ---------------------------------------------------------------- */
  const addressFields = (
    <div className="c4co__grid">
      <Field
        id="c4co-first"
        label="First Name"
        required
        placeholder="First name"
        value={form.firstName}
        onChange={set("firstName")}
      />
      <Field
        id="c4co-last"
        label="Last Name"
        required
        placeholder="Last name"
        value={form.lastName}
        onChange={set("lastName")}
      />
      <Field
        id="c4co-addr1"
        label="Address Line 1"
        required
        span="full"
        placeholder="Street address, P.O. box"
        value={form.address1}
        onChange={set("address1")}
      />
      <Field
        id="c4co-addr2"
        label="Address Line 2"
        span="full"
        placeholder="Apartment, suite (optional)"
        value={form.address2}
        onChange={set("address2")}
      />
      <Field
        id="c4co-addr3"
        label="Town / City"
        required
        placeholder="City"
        value={form.address3}
        onChange={set("address3")}
      />
      <Field
        id="c4co-addr4"
        label="County / State"
        placeholder="County"
        value={form.address4}
        onChange={set("address4")}
      />
      <Field
        id="c4co-postal"
        label="Postal Code"
        required
        placeholder="00000"
        value={form.postalCode}
        onChange={set("postalCode")}
      />
      <Field
        id="c4co-country"
        label="Country"
        required
        placeholder="United Kingdom"
        value={form.country}
        onChange={set("country")}
      />
      <Field
        id="c4co-phone"
        label="Phone Number"
        required
        type="tel"
        placeholder="+44 XX XXX XXX XXXX"
        value={form.phone}
        onChange={set("phone")}
      />
    </div>
  );

  const ukNotice = (
    <p className="c4co__notice">
      Our standard delivery service covers the United Kingdom. If you are
      outside the UK, please contact customer service for a delivery quote.
    </p>
  );

  const emptyState = (
    <div className="c4co__empty">
      <h1>Nothing to check out</h1>
      <p>Your cart is empty, so there is nothing to pay for yet.</p>
      <Link
        className="c4co__btn c4co__btn--primary"
        to={process.env.PUBLIC_URL + "/shop-grid-standard"}
      >
        Start shopping
      </Link>
    </div>
  );

  /* ---------------------------------------------------------------- *
   * Guest checkout — one page, four numbered sections
   * ---------------------------------------------------------------- */
  const guestCheckout = (
    <form className="c4co__layout" onSubmit={handleSubmit}>
      <div className="c4co__main">
        <div className="c4co__account">
          <div>
            <strong>Already have an account?</strong>
            <p>Sign in to use saved details and keep track of your orders.</p>
          </div>
          <div className="c4co__account-actions">
            <Link
              className="c4co__btn c4co__btn--primary"
              to={process.env.PUBLIC_URL + "/login-register"}
            >
              Sign In
            </Link>
            <Link
              className="c4co__btn c4co__btn--outline"
              to={process.env.PUBLIC_URL + "/login-register"}
            >
              Create Account
            </Link>
          </div>
        </div>

        <section className="c4co__card">
          <h2 className="c4co__card-title">1. Contact Information</h2>
          <p className="c4co__hint">
            We&rsquo;ll use your email to send the order confirmation and
            tracking updates. No account required.
          </p>
          <div className="c4co__grid">
            <Field
              id="c4co-g-first"
              label="First Name"
              required
              placeholder="First name"
              value={form.firstName}
              onChange={set("firstName")}
            />
            <Field
              id="c4co-g-last"
              label="Last Name"
              required
              placeholder="Last name"
              value={form.lastName}
              onChange={set("lastName")}
            />
            <Field
              id="c4co-g-email"
              label="Email Address"
              required
              type="email"
              placeholder="you@email.com"
              value={form.email}
              onChange={set("email")}
            />
            <Field
              id="c4co-g-phone"
              label="Phone Number"
              required
              type="tel"
              placeholder="+44 XX XXX XXX XXXX"
              value={form.phone}
              onChange={set("phone")}
            />
          </div>
        </section>

        <section className="c4co__card">
          <h2 className="c4co__card-title">2. Shipping Address</h2>
          {ukNotice}
          <div className="c4co__grid">
            <Field
              id="c4co-g-addr1"
              label="Address Line 1"
              required
              span="full"
              placeholder="Street address, P.O. box"
              value={form.address1}
              onChange={set("address1")}
            />
            <Field
              id="c4co-g-addr2"
              label="Address Line 2"
              span="full"
              placeholder="Apartment, suite (optional)"
              value={form.address2}
              onChange={set("address2")}
            />
            <Field
              id="c4co-g-addr3"
              label="Town / City"
              required
              placeholder="City"
              value={form.address3}
              onChange={set("address3")}
            />
            <Field
              id="c4co-g-addr4"
              label="County / State"
              placeholder="County"
              value={form.address4}
              onChange={set("address4")}
            />
            <Field
              id="c4co-g-postal"
              label="Postal Code"
              required
              placeholder="00000"
              value={form.postalCode}
              onChange={set("postalCode")}
            />
            <Field
              id="c4co-g-country"
              label="Country"
              required
              placeholder="United Kingdom"
              value={form.country}
              onChange={set("country")}
            />
          </div>

          <h3 className="c4co__sub">Delivery Method</h3>
          <DeliveryMethods
            options={deliveryQuotes}
            value={deliveryOption}
            currency={currency}
            onChange={setDeliveryOption}
          />
        </section>

        <section className="c4co__card">
          <h2 className="c4co__card-title">3. Payment</h2>
          <PaymentMethods value={paymentMethod} onChange={setPaymentMethod} />
        </section>

        <section className="c4co__card">
          <h2 className="c4co__card-title">4. Confirm Order</h2>

          <label className="c4co__check">
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              required
            />
            <span className="c4co__box" aria-hidden="true" />
            <span>
              I agree to the{" "}
              <Link to={process.env.PUBLIC_URL + "/Terms-and-Conditions"}>
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link to={process.env.PUBLIC_URL + "/refund"}>Return Policy</Link>
            </span>
          </label>

          <label className="c4co__check">
            <input
              type="checkbox"
              checked={emailUpdates}
              onChange={(e) => setEmailUpdates(e.target.checked)}
            />
            <span className="c4co__box" aria-hidden="true" />
            <span>I would like to receive email updates about my order status</span>
          </label>

          <label className="c4co__check c4co__check--muted">
            <input
              type="checkbox"
              checked={createAccount}
              disabled
              onChange={(e) => setCreateAccount(e.target.checked)}
            />
            <span className="c4co__box" aria-hidden="true" />
            <span>
              Create an account with these details after checkout
              <em> — sign up from the account page for now</em>
            </span>
          </label>

          <button
            type="submit"
            className="c4co__btn c4co__btn--place"
            disabled={processing || !agreeTerms || !hasItems}
          >
            {processing ? "Processing…" : "Place Order As Guest"}
          </button>
        </section>
      </div>

      <CheckoutSummary
        currency={currency}
        totals={totals}
        deliveryLabel={deliveryLabel}
      />
    </form>
  );

  /* ---------------------------------------------------------------- *
   * Signed-in checkout — shipping step, then payment step
   * ---------------------------------------------------------------- */
  const accountAddressLine = [user?.city, user?.state, user?.country]
    .filter(Boolean)
    .join(", ");

  const memberCheckout = (
    <form className="c4co__layout" onSubmit={handleSubmit}>
      <div className="c4co__main">
        <ol className="c4co__steps">
          <li className={step === "shipping" ? "is-active" : "is-done"}>
            <span>1</span> Shipping
          </li>
          <li className={step === "payment" ? "is-active" : ""}>
            <span>2</span> Payment
          </li>
        </ol>

        {step === "shipping" ? (
          <Fragment>
            <header className="c4co__head">
              <h1>Shipping Information</h1>
              <p>Choose a delivery address and shipping method.</p>
            </header>

            <section className="c4co__card">
              <h2 className="c4co__card-title">Delivery Address</h2>

              {accountAddressLine ? (
                <div className="c4co__radios">
                  <label
                    className={
                      useAccountAddress
                        ? "c4co__radio c4co__radio--active"
                        : "c4co__radio"
                    }
                  >
                    <input
                      type="radio"
                      name="c4co-address"
                      checked={useAccountAddress}
                      onChange={() => setUseAccountAddress(true)}
                    />
                    <span className="c4co__dot" aria-hidden="true" />
                    <span className="c4co__radio-body">
                      <span className="c4co__radio-title">
                        My account details
                      </span>
                      <span className="c4co__radio-note">
                        {user.name}
                        {accountAddressLine ? ` · ${accountAddressLine}` : ""}
                        {user.phoneNumber ? ` · ${user.phoneNumber}` : ""}
                      </span>
                    </span>
                  </label>

                  <label
                    className={
                      !useAccountAddress
                        ? "c4co__radio c4co__radio--active"
                        : "c4co__radio"
                    }
                  >
                    <input
                      type="radio"
                      name="c4co-address"
                      checked={!useAccountAddress}
                      onChange={() => setUseAccountAddress(false)}
                    />
                    <span className="c4co__dot" aria-hidden="true" />
                    <span className="c4co__radio-body">
                      <span className="c4co__radio-title">
                        Deliver somewhere else
                      </span>
                      <span className="c4co__radio-note">
                        Enter a different address below
                      </span>
                    </span>
                  </label>
                </div>
              ) : null}

              <p className="c4co__divider">
                <span>
                  {accountAddressLine
                    ? "Confirm or edit the delivery address"
                    : "Delivery address"}
                </span>
              </p>

              {ukNotice}
              {addressFields}

              <label className="c4co__check">
                <input
                  type="checkbox"
                  checked={saveAddress}
                  onChange={(e) => setSaveAddress(e.target.checked)}
                />
                <span className="c4co__box" aria-hidden="true" />
                <span>Save this address to my account</span>
              </label>
            </section>

            <section className="c4co__card">
              <h2 className="c4co__card-title">Shipping Method</h2>
              <DeliveryMethods
                options={deliveryQuotes}
                value={deliveryOption}
                currency={currency}
                onChange={setDeliveryOption}
              />
            </section>

            <section className="c4co__card">
              <h2 className="c4co__card-title">Order Notes (Optional)</h2>
              <Field id="c4co-notes" label="" span="full">
                <textarea
                  id="c4co-notes"
                  rows={4}
                  placeholder="Special delivery instructions, gift message, or any other notes…"
                  value={form.orderNotes}
                  onChange={set("orderNotes")}
                />
              </Field>
            </section>

            <div className="c4co__nav">
              <Link
                className="c4co__btn c4co__btn--outline"
                to={process.env.PUBLIC_URL + "/cart"}
              >
                ← Back To Cart
              </Link>
              <button
                type="button"
                className="c4co__btn c4co__btn--primary"
                onClick={() => setStep("payment")}
              >
                Continue To Payment
              </button>
            </div>
          </Fragment>
        ) : (
          <Fragment>
            <header className="c4co__head">
              <h1>Payment</h1>
              <p>Review your details, then place the order.</p>
            </header>

            <section className="c4co__card">
              <h2 className="c4co__card-title">Delivering to</h2>
              <address className="c4co__address">
                {`${form.firstName} ${form.lastName}`.trim()}
                <br />
                {[form.address1, form.address2, form.address3, form.address4, form.postalCode, form.country]
                  .filter(Boolean)
                  .join(", ")}
                <br />
                {form.phone}
              </address>
              <button
                type="button"
                className="c4co__linkbtn"
                onClick={() => setStep("shipping")}
              >
                Change
              </button>
            </section>

            <section className="c4co__card">
              <h2 className="c4co__card-title">Payment Method</h2>
              <PaymentMethods value={paymentMethod} onChange={setPaymentMethod} />
            </section>

            <section className="c4co__card">
              <h2 className="c4co__card-title">Billing Address</h2>
              <label className="c4co__check">
                <input
                  type="checkbox"
                  checked={billingSame}
                  onChange={(e) => setBillingSame(e.target.checked)}
                />
                <span className="c4co__box" aria-hidden="true" />
                <span>Same as delivery address</span>
              </label>

              {billingSame ? (
                <address className="c4co__address c4co__address--muted">
                  {[form.address1, form.address2, form.address3, form.address4, form.postalCode, form.country]
                    .filter(Boolean)
                    .join(", ")}
                </address>
              ) : (
                <div className="c4co__grid c4co__grid--tight">
                  <Field
                    id="c4co-b-first"
                    label="First Name"
                    required
                    placeholder="First name"
                    value={billing.firstName}
                    onChange={setBill("firstName")}
                  />
                  <Field
                    id="c4co-b-last"
                    label="Last Name"
                    required
                    placeholder="Last name"
                    value={billing.lastName}
                    onChange={setBill("lastName")}
                  />
                  <Field
                    id="c4co-b-addr1"
                    label="Address Line 1"
                    required
                    span="full"
                    placeholder="Street address"
                    value={billing.address1}
                    onChange={setBill("address1")}
                  />
                  <Field
                    id="c4co-b-addr2"
                    label="Address Line 2"
                    span="full"
                    placeholder="Apartment, suite (optional)"
                    value={billing.address2}
                    onChange={setBill("address2")}
                  />
                  <Field
                    id="c4co-b-city"
                    label="Town / City"
                    required
                    placeholder="City"
                    value={billing.address3}
                    onChange={setBill("address3")}
                  />
                  <Field
                    id="c4co-b-postal"
                    label="Postal Code"
                    required
                    placeholder="00000"
                    value={billing.postalCode}
                    onChange={setBill("postalCode")}
                  />
                  <Field
                    id="c4co-b-country"
                    label="Country"
                    required
                    placeholder="United Kingdom"
                    value={billing.country}
                    onChange={setBill("country")}
                  />
                  <Field
                    id="c4co-b-phone"
                    label="Phone Number"
                    type="tel"
                    placeholder="+44 XX XXX XXX XXXX"
                    value={billing.phone}
                    onChange={setBill("phone")}
                  />
                </div>
              )}
            </section>

            <section className="c4co__card">
              <h2 className="c4co__card-title">Confirm Order</h2>
              <label className="c4co__check">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  required
                />
                <span className="c4co__box" aria-hidden="true" />
                <span>
                  I agree to the{" "}
                  <Link to={process.env.PUBLIC_URL + "/Terms-and-Conditions"}>
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link to={process.env.PUBLIC_URL + "/refund"}>
                    Return Policy
                  </Link>
                </span>
              </label>

              <div className="c4co__nav">
                <button
                  type="button"
                  className="c4co__btn c4co__btn--outline"
                  onClick={() => setStep("shipping")}
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  className="c4co__btn c4co__btn--place"
                  disabled={processing || !agreeTerms || !hasItems}
                >
                  {processing ? "Processing…" : "Place Order"}
                </button>
              </div>
            </section>
          </Fragment>
        )}
      </div>

      <CheckoutSummary
        currency={currency}
        totals={totals}
        deliveryLabel={deliveryLabel}
      />
    </form>
  );

  return (
    <Fragment>
      <SEO
        titleTemplate="Checkout"
        description="Complete your Cey4Hub order securely."
      />

      <LayoutOne headerTop="visible">
        {processing ? (
          <ProcessingOverlay
            title="Processing Your Payment"
            text="Please wait while we securely process your payment and confirm your order. This may take a few seconds."
          />
        ) : null}

        <main className="c4co" hidden={processing}>
          <div className="c4wide">
            <nav className="c4co__crumbs" aria-label="Breadcrumb">
              <Link to={process.env.PUBLIC_URL + "/"}>Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Checkout</span>
            </nav>

            {!hasItems
              ? emptyState
              : isLoggedIn
              ? memberCheckout
              : guestCheckout}
          </div>
        </main>

        <NewsletterBar />
      </LayoutOne>
    </Fragment>
  );
};

export default Checkout;
