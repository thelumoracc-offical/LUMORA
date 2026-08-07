const PENDING_ORDER_KEY = 'lumora_pending_order_v1';
const COMPLETED_ORDER_KEY = 'lumora_completed_order_v1';

export function savePendingOrder(snapshot) {
  if (!snapshot?.orderId) return;
  try {
    sessionStorage.setItem(PENDING_ORDER_KEY, JSON.stringify(snapshot));
  } catch {
    /* private mode / quota */
  }
}

export function readPendingOrder() {
  try {
    const raw = sessionStorage.getItem(PENDING_ORDER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.orderId ? parsed : null;
  } catch {
    return null;
  }
}

export function clearPendingOrder() {
  try {
    sessionStorage.removeItem(PENDING_ORDER_KEY);
  } catch {
    /* ignore */
  }
}

/** Persists confirmation across page refresh (until a new order starts). */
export function saveCompletedOrder(snapshot) {
  if (!snapshot?.orderId) return;
  try {
    sessionStorage.setItem(COMPLETED_ORDER_KEY, JSON.stringify(snapshot));
  } catch {
    /* ignore */
  }
}

export function readCompletedOrder() {
  try {
    const raw = sessionStorage.getItem(COMPLETED_ORDER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.orderId ? parsed : null;
  } catch {
    return null;
  }
}

export function clearCompletedOrder() {
  try {
    sessionStorage.removeItem(COMPLETED_ORDER_KEY);
  } catch {
    /* ignore */
  }
}
