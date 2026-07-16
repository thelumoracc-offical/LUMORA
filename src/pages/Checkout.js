import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCartStock } from '../hooks/useCartStock';
import { formatPrice, calculateSubtotal, calculateDelivery } from '../utils/formatPrice';
import { submitOrder } from '../services/api';
import ScrollReveal from '../components/ScrollReveal';
import StockNotice from '../components/StockNotice';
import OrderConfirmation from '../components/OrderConfirmation';
import CopyNumberButton from '../components/CopyNumberButton';
import { scrollToTop } from '../utils/scrollLock';
import { PROVINCES, CITIES_BY_PROVINCE } from '../data/pakistanLocations';
import {
  PAYMENT_ACCOUNTS,
  PAYMENT_OPTIONS,
  ONLINE_PAYMENT_TYPES,
} from '../data/paymentConfig';
import {
  buildPaymentWhatsAppMessage,
  openWhatsApp,
  reserveWhatsAppWindow,
} from '../utils/whatsapp';
import {
  sanitizePhone,
  sanitizePostalCode,
  validateCheckoutForm,
} from '../utils/checkoutValidation';

const PAYMENT_CONFIRMATION_TEXT =
  'I confirm that I have completed my payment and understand that my order will only be processed after I send my payment screenshot on WhatsApp and the payment has been verified by the LUMORA team.';

const Checkout = () => {
  const { items, clearCart, notice, getStock } = useCartStock();
  const [paymentCategory, setPaymentCategory] = useState('cod');
  const [onlinePaymentType, setOnlinePaymentType] = useState('');
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [orderSnapshot, setOrderSnapshot] = useState(null);
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [paymentErrors, setPaymentErrors] = useState({});
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    province: '',
    postalCode: '',
  });

  const subtotal = calculateSubtotal(items);
  const delivery = calculateDelivery(subtotal);
  const total = subtotal + delivery;
  const cityOptions = form.province ? CITIES_BY_PROVINCE[form.province] || [] : [];
  const isOnline = paymentCategory === 'online';

  useEffect(() => {
    if (submitted) scrollToTop(true);
  }, [submitted]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    setSubmitError('');

    if (name === 'phone') {
      setForm({ ...form, phone: sanitizePhone(value) });
      return;
    }
    if (name === 'postalCode') {
      setForm({ ...form, postalCode: sanitizePostalCode(value) });
      return;
    }
    if (name === 'province') {
      setForm({ ...form, province: value, city: '' });
      return;
    }
    setForm({ ...form, [name]: value });
  };

  const handlePaymentCategoryChange = (category) => {
    setPaymentCategory(category);
    setPaymentErrors({});
    setSubmitError('');
    if (category === 'cod') {
      setOnlinePaymentType('');
      setPaymentConfirmed(false);
    }
  };

  const validateCartStock = () => {
    for (const item of items) {
      const stock = getStock(item.id);
      if (stock <= 0) return `${item.title} is Sold Out. Remove it from your cart to continue.`;
      if (item.quantity > stock) return `Only ${stock} available for ${item.title}.`;
    }
    return '';
  };

  const validatePayment = () => {
    const errors = {};
    if (isOnline) {
      if (!onlinePaymentType) errors.onlinePaymentType = 'Please select NayaPay or JazzCash';
      if (!paymentConfirmed) errors.paymentConfirmed = 'Please confirm your payment to continue';
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setPaymentErrors({});

    const errors = validateCheckoutForm(form);
    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      return;
    }

    const payErrors = validatePayment();
    if (Object.keys(payErrors).length) {
      setPaymentErrors(payErrors);
      return;
    }

    const stockError = validateCartStock();
    if (stockError) {
      setSubmitError(stockError);
      return;
    }

    const codOption = PAYMENT_OPTIONS.cod;
    const paymentPayload = isOnline
      ? {
          paymentMethod: PAYMENT_OPTIONS.online.paymentMethod,
          paymentType: onlinePaymentType,
          paymentStatus: 'Pending Verification',
        }
      : {
          paymentMethod: codOption.paymentMethod,
          paymentType: codOption.paymentType,
          paymentStatus: codOption.paymentStatus,
        };

    setSubmitting(true);
    // Reserve a tab during the click — popup blockers reject window.open after await
    const whatsAppWindow = isOnline ? reserveWhatsAppWindow() : null;

    try {
      const result = await submitOrder({
        items: items.map((item) => ({
          productId: item.id,
          productName: item.title,
          quantity: item.quantity,
        })),
        customer: form,
        ...paymentPayload,
        subtotal,
        delivery,
        total,
      });

      const snapshot = {
        orderId: result.orderId,
        status: result.status || (isOnline ? 'Pending Verification' : 'Pending'),
        items: items.map((item) => ({ ...item })),
        subtotal,
        delivery,
        total,
        paymentMethod: paymentPayload.paymentMethod,
        paymentType: paymentPayload.paymentType,
        paymentStatus: paymentPayload.paymentStatus,
        customer: { ...form },
        isOnlinePayment: isOnline,
      };

      if (isOnline) {
        const message = buildPaymentWhatsAppMessage({
          orderId: result.orderId,
          customer: form,
          paymentType: onlinePaymentType,
          total,
        });
        openWhatsApp(message, { preOpenedWindow: whatsAppWindow });
      }

      setOrderSnapshot(snapshot);
      clearCart();
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0 && !submitted) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="heading-md">Your cart is empty</h1>
        <Link to="/shop" className="btn-primary mt-6 inline-flex">Continue Shopping</Link>
      </div>
    );
  }

  if (submitted && orderSnapshot) {
    return (
      <div className="pt-36 md:pt-40 pb-20 px-6 md:px-12" data-nav-bg-gradient="#14100D,#1C1612,#14100D">
        <ScrollReveal direction="depth">
          <OrderConfirmation order={orderSnapshot} />
        </ScrollReveal>
      </div>
    );
  }

  const inputClass = (name) =>
    `input-field ${fieldErrors[name] ? 'border-red-400/60' : ''}`;

  const paymentCardClass = (active) =>
    `flex items-start gap-4 p-5 rounded-xl border cursor-pointer transition-all duration-300 ${
      active
        ? 'border-lumora-gold/50 bg-lumora-gold/5 shadow-hero'
        : 'border-lumora-cream/15 hover:border-lumora-gold/30'
    }`;

  return (
    <div className="pt-36 md:pt-40 pb-20" data-nav-bg-gradient="#14100D,#1C1612,#14100D">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <ScrollReveal>
          <span className="label-dark">Checkout</span>
          <h1 className="heading-lg mt-2 mb-10">Complete Your Order</h1>
        </ScrollReveal>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <ScrollReveal direction="left">
              <div className="card-dark p-8">
                <h2 className="font-serif text-xl text-lumora-cream mb-6">Customer Information</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <input
                      name="fullName"
                      placeholder="Full Name"
                      required
                      value={form.fullName}
                      onChange={handleChange}
                      className={inputClass('fullName')}
                    />
                    {fieldErrors.fullName && (
                      <p className="text-red-400 text-xs mt-1">{fieldErrors.fullName}</p>
                    )}
                  </div>
                  <div>
                    <input
                      name="email"
                      type="email"
                      placeholder="Email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className={inputClass('email')}
                    />
                    {fieldErrors.email && (
                      <p className="text-red-400 text-xs mt-1">{fieldErrors.email}</p>
                    )}
                  </div>
                  <div>
                    <input
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      placeholder="Phone (11 digits, e.g. 03001234567)"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      className={inputClass('phone')}
                      maxLength={11}
                    />
                    {fieldErrors.phone && (
                      <p className="text-red-400 text-xs mt-1">{fieldErrors.phone}</p>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1} direction="left">
              <div className="card-dark p-8">
                <h2 className="font-serif text-xl text-lumora-cream mb-6">Shipping Information</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <input
                      name="address"
                      placeholder="Address"
                      required
                      value={form.address}
                      onChange={handleChange}
                      className={inputClass('address')}
                    />
                    {fieldErrors.address && (
                      <p className="text-red-400 text-xs mt-1">{fieldErrors.address}</p>
                    )}
                  </div>
                  <div>
                    <select
                      name="province"
                      required
                      value={form.province}
                      onChange={handleChange}
                      className={inputClass('province')}
                    >
                      <option value="">Select Province</option>
                      {PROVINCES.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                    {fieldErrors.province && (
                      <p className="text-red-400 text-xs mt-1">{fieldErrors.province}</p>
                    )}
                  </div>
                  <div>
                    <select
                      name="city"
                      required
                      value={form.city}
                      onChange={handleChange}
                      disabled={!form.province}
                      className={inputClass('city')}
                    >
                      <option value="">
                        {form.province ? 'Select City' : 'Select province first'}
                      </option>
                      {cityOptions.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    {fieldErrors.city && (
                      <p className="text-red-400 text-xs mt-1">{fieldErrors.city}</p>
                    )}
                  </div>
                  <div>
                    <input
                      name="postalCode"
                      inputMode="numeric"
                      placeholder="Postal Code (5 digits)"
                      required
                      value={form.postalCode}
                      onChange={handleChange}
                      className={inputClass('postalCode')}
                      maxLength={5}
                    />
                    {fieldErrors.postalCode && (
                      <p className="text-red-400 text-xs mt-1">{fieldErrors.postalCode}</p>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2} direction="left">
              <div className="card-dark p-8">
                <h2 className="font-serif text-xl text-lumora-cream mb-6">Payment Method</h2>
                <div className="space-y-4">
                  {Object.entries(PAYMENT_OPTIONS).map(([key, method]) => (
                    <label key={key} className={paymentCardClass(paymentCategory === key)}>
                      <input
                        type="radio"
                        name="paymentCategory"
                        value={key}
                        checked={paymentCategory === key}
                        onChange={() => handlePaymentCategoryChange(key)}
                        className="mt-1 accent-lumora-gold shrink-0"
                      />
                      <div>
                        <p className="font-medium text-sm text-lumora-cream">{method.label}</p>
                        <p className="text-xs text-lumora-muted mt-1 leading-relaxed">{method.description}</p>
                      </div>
                    </label>
                  ))}
                </div>

                {isOnline && (
                  <div className="mt-8 space-y-8 animate-in fade-in duration-500">
                    <div>
                      <h3 className="font-serif text-lg text-lumora-cream mb-2">
                        Pay Using NayaPay or JazzCash
                      </h3>
                      <p className="text-sm text-lumora-muted mb-6">
                        Transfer the <span className="text-lumora-gold font-medium">exact order amount</span>{' '}
                        ({formatPrice(total)}) to one of the following accounts.
                      </p>

                      <div className="grid sm:grid-cols-2 gap-4">
                        {ONLINE_PAYMENT_TYPES.map(({ id, label, accountKey }) => {
                          const account = PAYMENT_ACCOUNTS[accountKey];
                          return (
                            <div
                              key={id}
                              className="p-5 rounded-xl border border-lumora-cream/10 bg-lumora-dark/40"
                            >
                              <p className="text-xs uppercase tracking-wider text-lumora-gold mb-3">{label}</p>
                              <p className="text-sm text-lumora-muted">Account Name</p>
                              <p className="text-lumora-cream font-medium mb-3">{account.accountName}</p>
                              <p className="text-sm text-lumora-muted">Number</p>
                              <p className="text-lumora-cream font-mono text-lg mb-4">{account.displayNumber}</p>
                              <CopyNumberButton value={account.number} />
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-serif text-lg text-lumora-cream mb-4">Select Payment Type</h3>
                      <div className="flex flex-wrap gap-3">
                        {ONLINE_PAYMENT_TYPES.map(({ id, label }) => (
                          <label
                            key={id}
                            className={`px-5 py-3 rounded-xl border cursor-pointer transition-all text-sm font-medium ${
                              onlinePaymentType === id
                                ? 'border-lumora-gold/50 bg-lumora-gold/10 text-lumora-gold'
                                : 'border-lumora-cream/15 text-lumora-muted hover:border-lumora-gold/30'
                            }`}
                          >
                            <input
                              type="radio"
                              name="onlinePaymentType"
                              value={id}
                              checked={onlinePaymentType === id}
                              onChange={() => {
                                setOnlinePaymentType(id);
                                setPaymentErrors((prev) => ({ ...prev, onlinePaymentType: '' }));
                              }}
                              className="sr-only"
                            />
                            {label}
                          </label>
                        ))}
                      </div>
                      {paymentErrors.onlinePaymentType && (
                        <p className="text-red-400 text-xs mt-2">{paymentErrors.onlinePaymentType}</p>
                      )}
                    </div>

                    <div className="p-5 rounded-xl border border-amber-500/25 bg-amber-500/5">
                      <p className="text-sm text-lumora-cream leading-relaxed">
                        <span className="font-semibold text-amber-300">Important:</span>{' '}
                        After completing your payment, you must send your payment screenshot on WhatsApp for
                        verification. Your order will remain under{' '}
                        <span className="text-amber-300 font-medium">Pending Verification</span> until our team
                        confirms your payment. If you have already paid but forgot to send the screenshot, simply
                        message us on WhatsApp with your Order Number and payment screenshot.
                      </p>
                    </div>

                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={paymentConfirmed}
                        onChange={(e) => {
                          setPaymentConfirmed(e.target.checked);
                          if (e.target.checked) {
                            setPaymentErrors((prev) => ({ ...prev, paymentConfirmed: '' }));
                          }
                        }}
                        className="mt-1 accent-lumora-gold shrink-0"
                      />
                      <span className="text-sm text-lumora-muted group-hover:text-lumora-cream/80 transition-colors leading-relaxed">
                        <span className="font-semibold text-lumora-cream">{PAYMENT_CONFIRMATION_TEXT}</span>
                      </span>
                    </label>
                    {paymentErrors.paymentConfirmed && (
                      <p className="text-red-400 text-xs mt-1">{paymentErrors.paymentConfirmed}</p>
                    )}
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.15} direction="right">
            <div className="card-dark p-8 h-fit sticky top-28">
              <h2 className="font-serif text-xl text-lumora-cream mb-6">Order Summary</h2>
              <div className="space-y-4 mb-6">
                {items.map((item) => {
                  const stock = getStock(item.id);
                  return (
                    <div key={item.id} className="flex gap-3">
                      <img src={item.image} alt="" className="w-14 h-14 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-lumora-cream truncate">{item.title}</p>
                        <p className="text-xs text-lumora-muted">Qty: {item.quantity}</p>
                        {stock > 0 && stock <= 3 && (
                          <p className="text-xs text-amber-400">Only {stock} left</p>
                        )}
                      </div>
                      <p className="text-sm font-medium text-lumora-gold">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  );
                })}
              </div>
              <StockNotice notice={notice} />
              <div className="space-y-3 pt-4 border-t border-lumora-cream/10 text-sm">
                <div className="flex justify-between">
                  <span className="text-lumora-muted">Subtotal</span>
                  <span className="text-lumora-cream">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-lumora-muted">Delivery</span>
                  <span className="text-lumora-cream">{delivery === 0 ? 'Free' : formatPrice(delivery)}</span>
                </div>
                <div className="flex justify-between font-serif text-xl pt-3 border-t border-lumora-cream/10">
                  <span className="text-lumora-cream">Total</span>
                  <span className="text-lumora-gold">{formatPrice(total)}</span>
                </div>
              </div>
              <button type="submit" className="btn-primary w-full mt-8" disabled={submitting}>
                {submitting ? 'Processing...' : 'Place Order'}
              </button>
              {isOnline && !submitting && (
                <p className="text-xs text-lumora-muted mt-2 text-center leading-relaxed">
                  WhatsApp will open automatically after your order is placed.
                </p>
              )}
              {submitError && (
                <p className="text-red-400 text-sm mt-3 text-center">{submitError}</p>
              )}
            </div>
          </ScrollReveal>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
