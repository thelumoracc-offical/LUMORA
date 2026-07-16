import { WHATSAPP_NUMBER_INTL } from '../data/paymentConfig';

/**
 * Returns a zero-padded plain order number string, e.g. "000042"
 */
export function formatOrderNumber(orderId) {
  return String(orderId).padStart(6, '0');
}

/**
 * Builds the pre-filled WhatsApp message customers send after online payment.
 * Dynamically includes the selected payment method (NayaPay / JazzCash).
 */
export function buildPaymentWhatsAppMessage({ orderId, customer, paymentType, total }) {
  const lines = [
    'Assalam-o-Alaikum.',
    '',
    'I have placed an order on LUMORA.',
    '',
    'Order ID:',
    `#${formatOrderNumber(orderId)}`,
    '',
    'Customer Name:',
    customer.fullName,
    '',
    'Phone:',
    customer.phone,
    '',
    'Payment Method:',
    paymentType,
    '',
    'Amount:',
    `PKR ${Number(total).toLocaleString('en-PK')}`,
    '',
    'I have completed the payment.',
    '',
    'The payment screenshot is attached.',
    '',
    'Kindly verify my payment.',
    '',
    'Thank you.',
  ];
  return lines.join('\n');
}

/**
 * Builds the full wa.me URL with the pre-filled message.
 */
export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(message)}`;
}

export function isMobileDevice() {
  return (
    /Android|iPhone|iPad|iPod|webOS|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    ) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

/**
 * Call synchronously inside a click handler BEFORE any await.
 * Desktop browsers block window.open after async work; this reserves a tab early.
 * Not needed on mobile — wa.me opens the app via same-tab navigation.
 */
export function reserveWhatsAppWindow() {
  if (isMobileDevice()) return null;
  try {
    return window.open('about:blank', '_blank');
  } catch {
    return null;
  }
}

/**
 * Opens WhatsApp with a pre-filled message.
 * - Mobile: same-tab navigation → WhatsApp app
 * - Desktop: redirects pre-opened tab, or opens new tab, or same-tab fallback
 */
export function openWhatsApp(message, options = {}) {
  const url = buildWhatsAppUrl(message);
  const { preOpenedWindow } = options;

  if (isMobileDevice()) {
    window.location.assign(url);
    return true;
  }

  if (preOpenedWindow && !preOpenedWindow.closed) {
    preOpenedWindow.location.href = url;
    preOpenedWindow.focus();
    return true;
  }

  const opened = window.open(url, '_blank', 'noopener,noreferrer');
  if (opened) {
    opened.focus();
    return true;
  }

  // Popup blocked — navigate in same tab so user still reaches WhatsApp
  window.location.assign(url);
  return true;
}
