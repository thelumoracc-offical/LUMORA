import { WHATSAPP_NUMBER_INTL, BANK_ACCOUNT, ONLINE_PAYMENT_TYPE } from '../data/paymentConfig';

/**
 * Returns a zero-padded plain order number string, e.g. "000042"
 */
export function formatOrderNumber(orderId) {
  if (orderId === undefined || orderId === null || orderId === '') {
    throw new Error('Order number is missing.');
  }
  return String(orderId).replace(/\D/g, '').padStart(6, '0');
}

/**
 * Builds the pre-filled WhatsApp message customers send after bank transfer.
 */
export function buildPaymentWhatsAppMessage({ orderId, customer, paymentType, total }) {
  if (orderId === undefined || orderId === null || orderId === '') {
    throw new Error('Cannot build WhatsApp message without an order number.');
  }
  const lines = [
    'Hi,',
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
    paymentType || ONLINE_PAYMENT_TYPE,
    '',
    'Bank:',
    BANK_ACCOUNT.bankName,
    '',
    'Amount:',
    `PKR ${Number(total).toLocaleString('en-PK')}`,
    '',
    'I have completed the bank transfer.',
    '',
    'The payment screenshot is attached.',
    '',
    'Thank you.',
  ];
  return lines.join('\n');
}

/** Customer message when checkout times out but the order may still have gone through. */
export function buildOrderConfirmationHelpMessage({ customer, total, paymentType }) {
  const lines = [
    'Hi,',
    'I placed an order on LUMORA but did not see confirmation on the website.',
    '',
    'Customer Name:',
    customer.fullName,
    '',
    'Phone:',
    customer.phone,
    '',
    'Payment Method:',
    paymentType || 'COD',
    '',
    'Amount:',
    `PKR ${Number(total || 0).toLocaleString('en-PK')}`,
    '',
    'Please confirm whether my order was received.',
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
 * - Mobile: same-tab navigation → WhatsApp app (call savePendingOrder before this)
 * - Desktop: redirects pre-opened tab, or opens new tab, or same-tab fallback
 */
export function openWhatsApp(message, options = {}) {
  const url = buildWhatsAppUrl(message);
  const { preOpenedWindow, deferMobileNavigation = false } = options;

  if (isMobileDevice()) {
    const go = () => window.location.assign(url);
    if (deferMobileNavigation) {
      requestAnimationFrame(go);
      return true;
    }
    go();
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
