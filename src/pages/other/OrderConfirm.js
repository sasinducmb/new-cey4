import React, { Fragment, useMemo, useRef } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useReactToPrint } from "react-to-print";
import SEO from "../../components/seo";
import LayoutOne from "../../layouts/LayoutOne";
import NewsletterBar from "../../components/newdesign/NewsletterBar";
import { useGetOrderByIdQuery } from "../../store/slices/orderSlice";
import { getDiscountPrice } from "../../helpers/product";
import { resolveImage, formatMoney } from "../../components/cart-redesign/pricing";

const Row = ({ label, value }) =>
  value === null || value === undefined || value === "" ? null : (
    <div className="c4ord__row">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );

const OrderConfirm = () => {
  const orderId = localStorage.getItem("orderId");
  const { data: order, error, isLoading } = useGetOrderByIdQuery(orderId, {
    skip: !orderId,
  });

  const currency = useSelector((state) => state.currency);
  const { products } = useSelector((state) => state.product);
  const receiptRef = useRef(null);

  const handlePrint = useReactToPrint({
    content: () => receiptRef.current,
    documentTitle: order?.customFullOrderId || "cey4hub-order",
  });

  /*
   * The order endpoint populates only each item's `name`, so the image and
   * unit price are looked up in the catalogue already held in the store.
   * Items no longer in the catalogue still render with name and quantity.
   */
  const lines = useMemo(() => {
    if (!order?.items) return [];
    const rate = currency.currencyRate || 1;

    return order.items.map((item) => {
      const productId = item.product?._id || item.product;
      const full = products.find((candidate) => candidate._id === productId);
      const base = full?.price?.basePrice;
      const discounted =
        base != null ? getDiscountPrice(base, full.discount) : null;
      const unit =
        base == null ? null : +((discounted ?? base) * rate).toFixed(2);

      return {
        key: productId || item.product?.name,
        name: item.product?.name || full?.name || "Product",
        quantity: item.quantity,
        image: full?.mainImage,
        unit,
        lineTotal: unit == null ? null : +(unit * item.quantity).toFixed(2),
      };
    });
  }, [order, products, currency.currencyRate]);

  const itemsSubtotal = +lines
    .reduce((total, line) => total + (line.lineTotal || 0), 0)
    .toFixed(2);
  const total = Number(order?.overallTotal || 0);
  /* Older orders don't carry totalDeliveryCost, so anything the paid total
     holds above the items is shown as delivery rather than silently lost. */
  const recordedShipping = Number(order?.totalDeliveryCost || 0);
  const shipping =
    recordedShipping > 0
      ? recordedShipping
      : Math.max(+(total - itemsSubtotal).toFixed(2), 0);

  const orderNumber =
    order?.customFullOrderId ||
    (order?.customOrderId ? `#${order.customOrderId}` : order?._id);

  const placedAt = order?.createdAt ? new Date(order.createdAt) : null;
  const email = order?.billingInfo?.email || order?.deliveryInfo?.DeliveryEmail;
  const phone = order?.deliveryInfo?.DeliveryPhone || order?.billingInfo?.phone;

  const deliveryAddress = order
    ? [
        order.deliveryInfo?.DeliveryStreetAddress,
        order.deliveryInfo?.DeliveryApartment,
        order.deliveryInfo?.DeliveryCity,
        order.deliveryInfo?.DeliveryState,
        order.deliveryInfo?.DeliveryPostalCode,
        order.billingInfo?.country,
      ]
        .filter(Boolean)
        .join(", ")
    : "";

  const body = () => {
    if (!orderId) {
      return (
        <div className="c4ord__card c4ord__card--center">
          <h1 className="c4ord__title">No recent order found</h1>
          <p className="c4ord__text">
            We couldn&rsquo;t find an order to show. If you have just paid,
            check your email for the confirmation.
          </p>
          <div className="c4ord__actions">
            <Link
              className="c4ord__btn c4ord__btn--primary"
              to={process.env.PUBLIC_URL + "/shop-grid-standard"}
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      );
    }

    if (isLoading) {
      return (
        <div className="c4ord__card c4ord__card--center">
          <span className="c4ord__spinner" aria-hidden="true" />
          <h1 className="c4ord__title">Loading your order…</h1>
        </div>
      );
    }

    if (error || !order?.billingInfo) {
      return (
        <div className="c4ord__card c4ord__card--center">
          <h1 className="c4ord__title">Order details unavailable</h1>
          <p className="c4ord__text">
            Your payment may still have gone through. Please check your email,
            or contact us with your order reference.
          </p>
          <div className="c4ord__actions">
            <Link
              className="c4ord__btn c4ord__btn--outline"
              to={process.env.PUBLIC_URL + "/contact"}
            >
              Contact Support
            </Link>
            <Link
              className="c4ord__btn c4ord__btn--primary"
              to={process.env.PUBLIC_URL + "/shop-grid-standard"}
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      );
    }

    return (
      <div ref={receiptRef}>
        <div className="c4ord__card c4ord__card--center">
          <span className="c4ord__badge c4ord__badge--ok" aria-hidden="true">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
              <path
                d="m5 12.5 4.5 4.5L19 7.5"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          <h1 className="c4ord__title">Order Placed Successfully!</h1>
          <p className="c4ord__text">
            Thank you, {order.billingInfo.firstName}. Your order has been
            received and is being processed.
            {email ? (
              <>
                {" "}
                A confirmation email is on its way to <strong>{email}</strong>.
              </>
            ) : null}
          </p>

          {orderNumber ? (
            <p className="c4ord__number">Order {orderNumber}</p>
          ) : null}

          <p className="c4ord__sent">
            {email ? <span>✉ Confirmation sent to {email}</span> : null}
            {phone ? <span>📱 Contact number {phone}</span> : null}
          </p>
        </div>

        <div className="c4ord__split">
          <section className="c4ord__card">
            <h2 className="c4ord__card-title">Delivery Information</h2>
            <dl className="c4ord__rows">
              <Row
                label="Recipient"
                value={order.deliveryInfo?.DeliveryFullName}
              />
              <Row label="Phone" value={order.deliveryInfo?.DeliveryPhone} />
              <Row label="Address" value={deliveryAddress} />
              <Row label="Delivery" value={order.shippingMethod || "Standard"} />
              <Row label="Notes" value={order.deliveryInfo?.DeliveryOrderNotes} />
            </dl>
          </section>

          <section className="c4ord__card">
            <h2 className="c4ord__card-title">Payment Information</h2>
            <dl className="c4ord__rows">
              <Row label="Method" value="Card (secure payment provider)" />
              <Row
                label="Order status"
                value={
                  <span className="c4ord__status">
                    {String(order.status || "pending").replace(/^\w/, (c) =>
                      c.toUpperCase()
                    )}
                  </span>
                }
              />
              <Row label="Reference" value={orderNumber} />
              <Row label="Tracking ID" value={order.trackId} />
              <Row
                label="Date"
                value={
                  placedAt
                    ? `${placedAt.toLocaleDateString()}, ${placedAt.toLocaleTimeString(
                        [],
                        { hour: "2-digit", minute: "2-digit" }
                      )}`
                    : null
                }
              />
            </dl>
          </section>
        </div>

        <section className="c4ord__card">
          <h2 className="c4ord__card-title">
            Items Ordered ({order.items.length}{" "}
            {order.items.length === 1 ? "Product" : "Products"})
          </h2>

          <ul className="c4ord__items">
            {lines.map((line) => (
              <li key={line.key}>
                <span className="c4ord__thumb">
                  {line.image ? (
                    <img
                      src={resolveImage(line.image)}
                      alt=""
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : null}
                </span>
                <span className="c4ord__item-info">
                  <span className="c4ord__item-name">{line.name}</span>
                  <span className="c4ord__item-qty">Qty {line.quantity}</span>
                </span>
                <span className="c4ord__item-price">
                  {line.lineTotal != null
                    ? formatMoney(currency, line.lineTotal)
                    : "—"}
                </span>
              </li>
            ))}
          </ul>

          <dl className="c4ord__totals">
            {itemsSubtotal > 0 ? (
              <div>
                <dt>Subtotal</dt>
                <dd>{formatMoney(currency, itemsSubtotal)}</dd>
              </div>
            ) : null}
            <div>
              <dt>Delivery</dt>
              <dd>{shipping > 0 ? formatMoney(currency, shipping) : "Free"}</dd>
            </div>
            <div className="c4ord__totals-grand">
              <dt>Total Paid</dt>
              <dd>{formatMoney(currency, total)}</dd>
            </div>
          </dl>
        </section>
      </div>
    );
  };

  return (
    <Fragment>
      <SEO
        titleTemplate="Order Confirmation"
        description="Your Cey4Hub order has been placed."
      />

      <LayoutOne headerTop="visible">
        <main className="c4ord">
          <div className="c4wide">
            <nav className="c4ord__crumbs" aria-label="Breadcrumb">
              <Link to={process.env.PUBLIC_URL + "/"}>Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Order Confirmation</span>
            </nav>

            {body()}

            {order?.billingInfo ? (
              <div className="c4ord__footer-actions">
                <button
                  type="button"
                  className="c4ord__btn c4ord__btn--outline"
                  onClick={handlePrint}
                >
                  Download Invoice (PDF)
                </button>
                <Link
                  className="c4ord__btn c4ord__btn--primary"
                  to={process.env.PUBLIC_URL + "/shop-grid-standard"}
                >
                  Continue Shopping
                </Link>
              </div>
            ) : null}
          </div>
        </main>

        <NewsletterBar />
      </LayoutOne>
    </Fragment>
  );
};

export default OrderConfirm;
