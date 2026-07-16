export const formatPrice = (amount) =>
  `Rs. ${amount.toLocaleString('en-PK')}`;

export const calculateDelivery = (subtotal) => (subtotal >= 10000 ? 0 : 350);

export const calculateSubtotal = (items) =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0);
