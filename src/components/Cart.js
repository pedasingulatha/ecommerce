import React, { useContext } from 'react';
import { CartContext } from '../contexts/CartContext';

function Cart() {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

  if (cartItems.length === 0) {
    return <p>Your cart is empty.</p>;
  }

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <section id="cart">
      <h2>Your Cart</h2>
      <ul>
        {cartItems.map(item => (
          <li key={item.id}>
            {item.title} - ${item.price.toFixed(2)}
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </li>
        ))}
      </ul>
      <p>Total: ${total.toFixed(2)}</p>
      <button onClick={() => alert('Proceed to checkout!')}>Checkout</button>
      <button onClick={clearCart}>Clear Cart</button>
    </section>
  );
}

export default Cart;
