/**
 * Google Apps Script Web App client for the LUMORA storefront.
 */
import { readProductCache, writeProductCache, clearProductCache } from '../utils/productCache';

const GAS_URL = process.env.REACT_APP_GAS_URL || '';

const CACHE_TTL_MS = 15 * 60_000;
const STALE_TTL_MS = 24 * 60 * 60_000;
const MAX_ATTEMPTS = 2;

const memoryCache = { data: null, at: 0 };
let inflight = null;

function seedMemoryFromStorage() {
  if (memoryCache.data) return;
  const stored = readProductCache({ allowStale: true });
  if (stored) {
    memoryCache.data = stored;
    memoryCache.at = Date.now();
  }
}

function getStaleProducts() {
  seedMemoryFromStorage();
  if (!memoryCache.data) return null;
  if (Date.now() - memoryCache.at > STALE_TTL_MS) return null;
  return memoryCache.data;
}

async function gasRequest(action, payload = {}, attempt = 1) {
  if (!GAS_URL) {
    throw new Error('REACT_APP_GAS_URL is not configured. Set it in your .env file.');
  }

  const isProductFetch = action === 'getProducts';
  if (isProductFetch && attempt === 1) {
    seedMemoryFromStorage();
    const fresh = memoryCache.data && Date.now() - memoryCache.at < CACHE_TTL_MS;
    if (fresh) return memoryCache.data;
    if (inflight) return inflight;
  }

  const run = (async () => {
    let text;
    try {
      const res = await fetch(GAS_URL, {
        method: 'POST',
        mode: 'cors',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action, ...payload }),
      });
      text = await res.text();
    } catch (networkErr) {
      if (attempt < MAX_ATTEMPTS) {
        await new Promise((r) => setTimeout(r, 400 * attempt));
        return gasRequest(action, payload, attempt + 1);
      }
      if (isProductFetch) {
        const stale = getStaleProducts();
        if (stale) return stale;
      }
      throw networkErr;
    }

    let data;
    try {
      data = JSON.parse(text);
    } catch {
      const preview = text.replace(/\s+/g, ' ').trim().slice(0, 120);
      const isHtml = preview.startsWith('<!DOCTYPE') || preview.startsWith('<html');
      if (isHtml && attempt < MAX_ATTEMPTS) {
        await new Promise((r) => setTimeout(r, 600 * attempt));
        return gasRequest(action, payload, attempt + 1);
      }
      if (isProductFetch) {
        const stale = getStaleProducts();
        if (stale) return stale;
      }
      throw new Error(
        isHtml
          ? 'Store temporarily busy — please wait and refresh.'
          : `Invalid response from Google Apps Script (${preview || 'empty'})`
      );
    }

    if (data.error) {
      if (isProductFetch) {
        const stale = getStaleProducts();
        if (stale) return stale;
      }
      throw new Error(data.error);
    }

    const result = data.data !== undefined ? data.data : data;

    if (isProductFetch) {
      memoryCache.data = result;
      memoryCache.at = Date.now();
      writeProductCache(result);
    }

    return result;
  })();

  if (isProductFetch && attempt === 1) {
    inflight = run;
    try {
      return await run;
    } finally {
      inflight = null;
    }
  }

  return run;
}

export const fetchProducts = () => gasRequest('getProducts', { activeOnly: true });

export const submitOrder = (order) => {
  memoryCache.data = null;
  memoryCache.at = 0;
  clearProductCache();
  return gasRequest('createOrder', order);
};

export const fetchOrder = (orderId) => gasRequest('getOrderById', { orderId });

export const submitContactMessage = (message) => gasRequest('saveContact', message);

export const subscribeNewsletter = (email) => gasRequest('subscribeNewsletter', { email });

export const logVisitor = (payload) => gasRequest('logVisitor', payload);
