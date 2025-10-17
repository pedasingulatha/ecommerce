import React, { useContext } from 'react';
import { CartContext } from '../contexts/CartContext';

function Header() {
  const { cartItems } = useContext(CartContext);

  return (
    <header>
      <h1>E-commerce Store</h1>
      <nav>
        <a href="#products">Products</a> | 
        <a href="#cart">Cart ({cartItems.length})</a>
      </nav>
    </header>
  );
}

export default Header;
