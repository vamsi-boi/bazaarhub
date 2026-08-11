const STORAGE_KEYS = {
  CART: 'bazaarhub_cart',
  WISHLIST: 'bazaarhub_wishlist',
  USER: 'bazaarhub_user',
  RECENTLY_VIEWED: 'bazaarhub_recently_viewed',
  ORDERS: 'bazaarhub_orders',
  ADDRESSES: 'bazaarhub_addresses',
  COMPARE: 'bazaarhub_compare',
  SEARCH_HISTORY: 'bazaarhub_search_history',
};

/** Get parsed JSON from localStorage */
export function getFromStorage(key, defaultValue = []) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

/** Save value as JSON to localStorage */
export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
}

/** Remove item from localStorage */
export function removeFromStorage(key) {
  localStorage.removeItem(key);
}

/* ── Cart ────────────────────────── */
export const getCart = () => getFromStorage(STORAGE_KEYS.CART, []);
export const saveCart = (items) => saveToStorage(STORAGE_KEYS.CART, items);

/* ── Wishlist ────────────────────── */
export const getWishlist = () => getFromStorage(STORAGE_KEYS.WISHLIST, []);
export const saveWishlist = (items) => saveToStorage(STORAGE_KEYS.WISHLIST, items);

/* ── User ────────────────────────── */
export const getUser = () => getFromStorage(STORAGE_KEYS.USER, null);
export const saveUser = (user) => saveToStorage(STORAGE_KEYS.USER, user);
export const clearUser = () => removeFromStorage(STORAGE_KEYS.USER);

/* ── Recently Viewed ─────────────── */
export const getRecentlyViewed = () => getFromStorage(STORAGE_KEYS.RECENTLY_VIEWED, []);
export function addToRecentlyViewed(product) {
  const items = getRecentlyViewed();
  const filtered = items.filter((p) => p.id !== product.id);
  const updated = [product, ...filtered].slice(0, 10);
  saveToStorage(STORAGE_KEYS.RECENTLY_VIEWED, updated);
}

/* ── Orders ──────────────────────── */
export const getOrders = () => getFromStorage(STORAGE_KEYS.ORDERS, []);
export function saveOrder(order) {
  const orders = getOrders();
  saveToStorage(STORAGE_KEYS.ORDERS, [order, ...orders]);
}

/* ── Addresses ───────────────────── */
export const getAddresses = () => getFromStorage(STORAGE_KEYS.ADDRESSES, []);
export const saveAddresses = (addresses) => saveToStorage(STORAGE_KEYS.ADDRESSES, addresses);

/* ── Search History ──────────────── */
export const getSearchHistory = () => getFromStorage(STORAGE_KEYS.SEARCH_HISTORY, []);
export function addToSearchHistory(query) {
  if (!query.trim()) return;
  const history = getSearchHistory();
  const filtered = history.filter((q) => q.toLowerCase() !== query.toLowerCase());
  const updated = [query, ...filtered].slice(0, 5);
  saveToStorage(STORAGE_KEYS.SEARCH_HISTORY, updated);
}
export const clearSearchHistory = () => removeFromStorage(STORAGE_KEYS.SEARCH_HISTORY);

export { STORAGE_KEYS };
