import { CONTACT_PHONE } from './contactInfo';

export const WHATSAPP_NUMBER = process.env.REACT_APP_WHATSAPP_NUMBER || CONTACT_PHONE;
export const WHATSAPP_NUMBER_INTL = `92${WHATSAPP_NUMBER.replace(/^0/, '')}`;

/** Meezan Bank account for online orders */
export const BANK_ACCOUNT = {
  accountName: 'MUHAMMAD HUSSNAIN ALI',
  bankName: 'Meezan Bank Limited',
  accountNumber: '02360111654069',
  iban: 'PK98MEZN0002360111654069',
};

export const ONLINE_PAYMENT_TYPE = 'Bank Transfer';

export const PAYMENT_OPTIONS = {
  cod: {
    paymentMethod: 'COD',
    paymentType: 'COD',
    paymentStatus: 'Pending (Cash on Delivery)',
    label: 'Cash on Delivery',
    description: 'Pay when your order is delivered to your doorstep.',
  },
  online: {
    paymentMethod: 'Online Payment',
    paymentType: ONLINE_PAYMENT_TYPE,
    paymentStatus: 'Pending Verification',
    label: 'Bank Transfer',
    description:
      'Transfer the exact order amount to our Meezan Bank Limited account, then send your payment screenshot on WhatsApp for verification.',
  },
};

/** Legacy types kept so older orders still display correctly in admin. */
const LEGACY_ONLINE_TYPES = ['NayaPay', 'JazzCash'];

export const isOnlinePaymentOrder = (order) =>
  order?.paymentMethod === 'Online Payment' ||
  order?.paymentType === ONLINE_PAYMENT_TYPE ||
  LEGACY_ONLINE_TYPES.includes(order?.paymentType) ||
  order?.isOnlinePayment === true;
