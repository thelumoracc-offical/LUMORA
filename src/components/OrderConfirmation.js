import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineCheck, HiOutlineX, HiOutlineTruck, HiOutlineClock } from 'react-icons/hi';
import { formatPrice } from '../utils/formatPrice';
import { fetchOrder } from '../services/api';
import {
  buildPaymentWhatsAppMessage,
  buildWhatsAppUrl,
  openWhatsApp,
} from '../utils/whatsapp';

/* ─────────────────────────────────────────────
   Helpers
   ───────────────────────────────────────────── */

/** True when the order was placed with an online payment method. */
function isOnlineOrder(order) {
  return (
    order.paymentMethod === 'Online Payment' ||
    order.paymentType === 'NayaPay' ||
    order.paymentType === 'JazzCash' ||
    order.isOnlinePayment === true
  );
}

/**
 * Resolve live status from API — never downgrade unverified online orders to Pending.
 * The confirmation page polls getOrderById; legacy sheet rows may return status
 * "Pending" while paymentStatus is still "Pending Verification".
 */
function resolveLiveOrderStatus(data, online) {
  if (!data?.status) return null;

  const isOnline =
    online ||
    data.paymentMethod === 'Online Payment' ||
    data.paymentType === 'NayaPay' ||
    data.paymentType === 'JazzCash';

  if (isOnline) {
    if (data.paymentStatus === 'Pending Verification') return 'Pending Verification';
    if (data.paymentStatus === 'Rejected') return 'Payment Failed';
    if (data.paymentStatus === 'Verified') return data.status || 'Confirmed';
    if (data.status === 'Pending') return 'Pending Verification';
  }

  return data.status;
}

/* ─────────────────────────────────────────────
   Status copy — keyed by ORDER STATUS
   ───────────────────────────────────────────── */
const STATUS_COPY = {
  Pending: {
    badge: 'Order Received',
    title: 'Thank you for your order',
    message:
      'We have received your order. Our team will review it and contact you shortly if anything is needed.',
    tone: 'green',
  },
  'Pending Verification': {
    badge: 'Payment Pending Verification',
    title: 'Your order has been created',
    message:
      'Your order has been created successfully. Your payment is currently awaiting verification by our team. Once your payment is verified, your order status will automatically change to Processing and we will begin preparing your order.',
    tone: 'amber',
  },
  Processing: {
    badge: 'Processing',
    title: 'Your order is being processed',
    message:
      'Your payment has been verified. Your order is now being prepared and will be packed soon.',
    tone: 'gold',
  },
  Packed: {
    badge: 'Packed',
    title: 'Your order is packed',
    message:
      'Your order has been packed and is ready for dispatch. You will be notified once it is on its way.',
    tone: 'gold',
  },
  Confirmed: {
    badge: 'Confirmed',
    title: 'Your order is confirmed',
    message:
      'Your order has been confirmed and is being prepared. We will notify you when it is dispatched.',
    tone: 'gold',
  },
  Dispatched: {
    badge: 'Dispatched',
    title: 'Your order is on its way',
    message:
      'Your order has been dispatched and is heading to you. We will contact you if any delivery details are needed.',
    tone: 'gold',
  },
  Delivered: {
    badge: 'Delivered',
    title: 'Order delivered',
    message: 'Your order has been delivered. Thank you for shopping with LUMORA.',
    tone: 'green',
  },
  'Payment Failed': {
    badge: 'Payment Failed',
    title: 'Payment could not be verified',
    message:
      'Unfortunately your payment could not be verified. Your order has been put on hold and your reserved stock has been released. Please contact us on WhatsApp or place a new order.',
    tone: 'red',
  },
  Cancelled: {
    badge: 'Cancelled',
    title: 'This order was cancelled',
    message: 'This order is no longer active. If you have questions, please reach out to us.',
    tone: 'red',
  },
  Returned: {
    badge: 'Returned',
    title: 'Order returned',
    message: 'This order has been marked as returned. If you have questions, please contact us.',
    tone: 'red',
  },
};

const toneStyles = {
  green: { ring: 'bg-green-900/25',  icon: 'text-green-400'  },
  gold:  { ring: 'bg-lumora-gold/15',icon: 'text-lumora-gold' },
  amber: { ring: 'bg-amber-500/15',  icon: 'text-amber-400'  },
  red:   { ring: 'bg-red-900/25',    icon: 'text-red-400'    },
};

function StatusIcon({ status, toneClass }) {
  if (status === 'Cancelled' || status === 'Payment Failed' || status === 'Returned') {
    return <HiOutlineX className={`w-8 h-8 ${toneClass}`} />;
  }
  if (status === 'Dispatched') {
    return <HiOutlineTruck className={`w-8 h-8 ${toneClass}`} />;
  }
  if (status === 'Pending Verification') {
    return <HiOutlineClock className={`w-8 h-8 ${toneClass}`} />;
  }
  return <HiOutlineCheck className={`w-8 h-8 ${toneClass}`} />;
}

function badgeCls(status) {
  if (status === 'Cancelled' || status === 'Payment Failed' || status === 'Returned') {
    return 'bg-red-900/30 text-red-300';
  }
  if (status === 'Pending Verification') {
    return 'bg-amber-500/15 text-amber-300';
  }
  if (
    status === 'Confirmed' || status === 'Processing' ||
    status === 'Packed'    || status === 'Dispatched'
  ) {
    return 'bg-lumora-gold/15 text-lumora-gold';
  }
  return 'bg-green-900/25 text-green-300';
}

/* ─────────────────────────────────────────────
   Badge used inside the status rows
   ───────────────────────────────────────────── */
function StatusPill({ label }) {
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] uppercase tracking-wider ${badgeCls(label)}`}>
      {label}
    </span>
  );
}

/* ─────────────────────────────────────────────
   Component
   ───────────────────────────────────────────── */
export default function OrderConfirmation({ order }) {
  const online = isOnlineOrder(order);

  /**
   * Initial status is derived purely from the snapshot — no API call needed.
   *
   * - Online payment → always starts as 'Pending Verification' (the backend
   *   sets this on createOrder; paymentPayload in Checkout.js enforces it too)
   * - COD → 'Pending'
   *
   * We do NOT rely on order.isOnlinePayment alone because it could be stale.
   * We check paymentMethod/paymentType/paymentStatus directly.
   */
  const initialStatus = online ? 'Pending Verification' : 'Pending';
  const [orderStatus, setOrderStatus] = useState(initialStatus);

  // Live-poll every 15 s for admin-driven transitions (verify → Processing, etc.).
  // resolveLiveOrderStatus prevents unverified online orders flipping to "Order Received".
  useEffect(() => {
    let active = true;
    const sync = () => {
      fetchOrder(order.orderId)
        .then((data) => {
          if (!active) return;
          const resolved = resolveLiveOrderStatus(data, online);
          if (resolved) setOrderStatus(resolved);
        })
        .catch(() => {});
    };
    const id = setInterval(sync, 15000);
    return () => { active = false; clearInterval(id); };
  }, [order.orderId, online]);

  const copy  = STATUS_COPY[orderStatus] || STATUS_COPY.Pending;
  const tone  = toneStyles[copy.tone]    || toneStyles.green;

  const paymentWhatsAppMessage =
    online && order.customer
      ? buildPaymentWhatsAppMessage({
          orderId: order.orderId,
          customer: order.customer,
          paymentType: order.paymentType,
          total: order.total,
        })
      : null;
  const paymentWhatsAppUrl = paymentWhatsAppMessage
    ? buildWhatsAppUrl(paymentWhatsAppMessage)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-xl mx-auto"
    >
      {/* ── Status hero card ── */}
      <div className="card-dark p-8 md:p-10 text-center">
        <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-6 ${tone.ring}`}>
          <StatusIcon status={orderStatus} toneClass={tone.icon} />
        </div>

        <span className={`inline-block px-3 py-1 rounded-full text-[11px] uppercase tracking-wider mb-3 ${badgeCls(orderStatus)}`}>
          {copy.badge}
        </span>

        <h1 className="heading-md">{copy.title}</h1>
        <p className="text-lumora-gold font-medium mt-2">Order #{order.orderId}</p>
        <p className="text-body-dark mt-4 leading-relaxed">{copy.message}</p>

        {/* ── Online payment status rows ── */}
        {online && orderStatus === 'Pending Verification' && (
          <div className="mt-6 space-y-3 text-left">
            <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-lumora-dark/40 border border-lumora-cream/10">
              <span className="text-xs text-lumora-muted uppercase tracking-wider">Order Status</span>
              <StatusPill label="Pending Verification" />
            </div>
            <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-lumora-dark/40 border border-lumora-cream/10">
              <span className="text-xs text-lumora-muted uppercase tracking-wider">Payment Status</span>
              <StatusPill label="Pending Verification" />
            </div>
            <p className="text-xs text-amber-300/90 px-4 py-3 rounded-lg bg-amber-500/10 border border-amber-500/20 leading-relaxed">
              Send your payment screenshot on WhatsApp to complete verification.
              Include your Order #{order.orderId} in the message.
            </p>
            {paymentWhatsAppUrl && (
              <a
                href={paymentWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault();
                  openWhatsApp(paymentWhatsAppMessage);
                }}
                className="flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white font-medium text-sm transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Send Payment Screenshot on WhatsApp
              </a>
            )}
          </div>
        )}

        {/* ── Payment verified — confirmed, awaiting dispatch ── */}
        {online && (orderStatus === 'Confirmed' || orderStatus === 'Processing') && (
          <div className="mt-6 space-y-3 text-left">
            <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-lumora-dark/40 border border-lumora-cream/10">
              <span className="text-xs text-lumora-muted uppercase tracking-wider">Order Status</span>
              <StatusPill label={orderStatus === 'Processing' ? 'Processing' : 'Confirmed'} />
            </div>
            <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-lumora-dark/40 border border-lumora-cream/10">
              <span className="text-xs text-lumora-muted uppercase tracking-wider">Payment Status</span>
              <StatusPill label="Verified" />
            </div>
          </div>
        )}

        {/* ── Payment rejected ── */}
        {orderStatus === 'Payment Failed' && (
          <p className="text-xs text-red-300/90 mt-5 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/20 leading-relaxed">
            Your reserved stock has been released. Please place a new order or contact us on WhatsApp for assistance.
          </p>
        )}
      </div>

      {/* ── Order summary card ── */}
      <div className="card-dark p-6 md:p-8 mt-6">
        <h2 className="font-serif text-lg text-lumora-cream mb-5">Order summary</h2>

        <ul className="space-y-3">
          {order.items.map((item) => (
            <li key={item.id ?? item.title} className="flex justify-between gap-4 text-sm">
              <span className="text-lumora-cream">
                {item.title}
                <span className="text-lumora-muted"> × {item.quantity}</span>
              </span>
              <span className="text-lumora-gold shrink-0">
                {formatPrice(item.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-5 pt-5 border-t border-lumora-cream/10 space-y-2 text-sm">
          <div className="flex justify-between text-lumora-muted">
            <span>Subtotal</span>
            <span className="text-lumora-cream">{formatPrice(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-lumora-muted">
            <span>Delivery</span>
            <span className="text-lumora-cream">
              {order.delivery === 0 ? 'Free' : formatPrice(order.delivery)}
            </span>
          </div>
          <div className="flex justify-between font-serif text-lg pt-2">
            <span className="text-lumora-cream">Total</span>
            <span className="text-lumora-gold">{formatPrice(order.total)}</span>
          </div>
        </div>

        <p className="text-xs text-lumora-muted mt-5 leading-relaxed">
          {order.paymentType && order.paymentType !== 'COD'
            ? order.paymentType
            : 'COD'}
          {order.paymentStatus ? ` · ${order.paymentStatus}` : ''}
          {' · '}
          {order.customer.fullName}
          {' · '}
          {order.customer.phone}
        </p>
      </div>

      {/* ── CTA ── */}
      <div className="mt-8">
        <Link
          to="/shop"
          className="btn-primary w-full text-center magnetic-btn inline-flex justify-center"
        >
          Continue Shopping
        </Link>
      </div>
    </motion.div>
  );
}
