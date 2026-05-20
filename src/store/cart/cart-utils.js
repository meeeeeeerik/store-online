export function getCartProductsQuantity(cart) {
  return cart.reduce((total, item) => total + item.quantity, 0);
}
