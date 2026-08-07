const STORAGE_KEY = 'lumora_checkout_idem_v1';
const TTL_MS = 30 * 60_000;

export function buildCheckoutFingerprint(items, total, paymentMethod) {
  const cart = (items || [])
    .map((i) => `${i.id}x${i.quantity}`)
    .sort()
    .join(',');
  return `${cart}|${total}|${paymentMethod || ''}`;
}

function newKey() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `lumora-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

/** Same cart + payment → same key until order succeeds (safe retries / double-tap). */
export function getCheckoutIdempotencyKey(fingerprint) {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const stored = JSON.parse(raw);
      if (
        stored.fingerprint === fingerprint &&
        stored.key &&
        Date.now() - stored.at < TTL_MS
      ) {
        return stored.key;
      }
    }
  } catch {
    /* private mode */
  }

  const key = newKey();
  try {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ key, fingerprint, at: Date.now() })
    );
  } catch {
    /* ignore */
  }
  return key;
}

export function clearCheckoutIdempotencyKey() {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}
