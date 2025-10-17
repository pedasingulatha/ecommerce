import React from 'react';
import { CartProvider } from './contexts/CartContext';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Login from './components/Login';
import Signup from './components/Signup';
import Footer from './components/Footer';

function App() {
  return (
    <CartProvider>
      <Header />
      <main>
        <ProductList />
        <Cart />
        <Checkout />
        <Login />
        <Signup />
      </main>
      <Footer />
    </CartProvider>
  );
}

export default App;
