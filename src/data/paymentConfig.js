import { CONTACT_PHONE, CONTACT_PHONE_DISPLAY } from './contactInfo';

/** NayaPay & JazzCash account details — override via .env when needed */
export const PAYMENT_ACCOUNTS = {
  nayapay: {
    label: 'NayaPay',
    accountName: 'LUMORA',
    number: process.env.REACT_APP_NAYAPAY_NUMBER || CONTACT_PHONE,
    displayNumber: process.env.REACT_APP_NAYAPAY_DISPLAY || CONTACT_PHONE_DISPLAY,
  },
  jazzcash: {
    label: 'JazzCash',
    accountName: 'LUMORA',
    number: process.env.REACT_APP_JAZZCASH_NUMBER || CONTACT_PHONE,
    displayNumber: process.env.REACT_APP_JAZZCASH_DISPLAY || CONTACT_PHONE_DISPLAY,
  },
};

export const WHATSAPP_NUMBER = process.env.REACT_APP_WHATSAPP_NUMBER || CONTACT_PHONE;

export const WHATSAPP_NUMBER_INTL = `92${WHATSAPP_NUMBER.replace(/^0/, '')}`;

export const PAYMENT_OPTIONS = {
  cod: {
    paymentMethod: 'COD',
    paymentType: 'COD',
    paymentStatus: 'Pending (Cash on Delivery)',
    label: 'COD',
    description: 'Pay when your order is delivered to your doorstep.',
  },
  online: {
    paymentMethod: 'Online Payment',
    label: 'Online Payment (NayaPay / JazzCash)',
    description:
      'Transfer your payment using NayaPay or JazzCash and send the payment screenshot on WhatsApp for verification.',
  },
};

export const ONLINE_PAYMENT_TYPES = [
  { id: 'NayaPay', label: 'NayaPay', accountKey: 'nayapay' },
  { id: 'JazzCash', label: 'JazzCash', accountKey: 'jazzcash' },
];
