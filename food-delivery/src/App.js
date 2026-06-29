import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import FoodCard from './components/FoodCard';
import Cart from './components/Cart';
import foodItems from './data';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [toast, setToast] = useState('');

  // LocalStorage se cart load kar
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Cart change ho to save kar de
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Toast 2 sec baad hata de
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(''), 2000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const addToCart = (food) => {
    const exist = cartItems.find(item => item.id === food.id);
    if (exist) {
      setCartItems(cartItems.map(item => 
        item.id === food.id? {...exist, quantity: exist.quantity + 1 } : item
      ));
    } else {
      setCartItems([...cartItems, {...food, quantity: 1 }]);
    }
    setToast(`${food.name} added to cart!`);
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item.id!== id));
    setToast('Item removed');
  };

  const updateQuantity = (id, newQty) => {
    if (newQty === 0) {
      removeFromCart(id);
    } else {
      setCartItems(cartItems.map(item => 
        item.id === id? {...item, quantity: newQty } : item
      ));
    }
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="App">
      <Header cartCount={cartCount} setShowCart={setShowCart} />
      
      {toast && <div className="toast">{toast}</div>}
      
      <div className="food-container">
        {foodItems.map(food => (
          <FoodCard key={food.id} food={food} addToCart={addToCart} />
        ))}
      </div>

      {showCart && (
        <Cart 
          cartItems={cartItems} 
          setShowCart={setShowCart}
          removeFromCart={removeFromCart}
          updateQuantity={updateQuantity}
          setCartItems={setCartItems}
          setToast={setToast}
        />
      )}
    </div>
  );
}

export default App;