/**
 * Google Apps Script Web App client for the LUMORA storefront.
 */
const GAS_URL = process.env.REACT_APP_GAS_URL || '';

async function gasRequest(action, payload = {}) {
  if (!GAS_URL) {
    throw new Error('REACT_APP_GAS_URL is not configured. Set it in your .env file.');
  }

  const res = await fetch(GAS_URL, {
    method: 'POST',
    mode: 'cors',
    redirect: 'follow',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action, ...payload }),
  });

  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('Invalid response from Google Apps Script');
  }

  if (data.error) throw new Error(data.error);
  return data.data !== undefined ? data.data : data;
}

export const fetchProducts = () => gasRequest('getProducts', { activeOnly: true });

export const submitOrder = (order) => gasRequest('createOrder', order);

export const fetchOrder = (orderId) => gasRequest('getOrderById', { orderId });

export const submitContactMessage = (message) => gasRequest('saveContact', message);

export const subscribeNewsletter = (email) => gasRequest('subscribeNewsletter', { email });

export const logVisitor = (payload) => gasRequest('logVisitor', payload);
