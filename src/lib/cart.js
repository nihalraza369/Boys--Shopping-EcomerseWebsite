export const CART_KEY = 'site_cart_v1';

export function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  } catch (e) {
    return [];
  }
}

export function setCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  try { window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { count: getItemCount() } })); } catch (e) {}
}

export function getItemCount() {
  const cart = getCart();
  return cart.reduce((sum, it) => sum + (it.quantity || 1), 0);
}

export function addItem(item) {
  const cart = getCart();
  const idx = cart.findIndex(c => c.id === item.id && (item.size ? c.size === item.size : true) && (item.color ? c.color === item.color : true));
  if (idx > -1) {
    cart[idx].quantity = (cart[idx].quantity || 1) + (item.quantity || 1);
  } else {
    cart.push({ ...item, quantity: item.quantity || 1 });
  }
  setCart(cart);
  // notify listeners
  try {
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { count: getItemCount() } }));
  } catch (e) {}
  return cart;
}

export function clearCart() {
  setCart([]);
  try { window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { count: 0 } })); } catch (e) {}
}
