import React from 'react';

function Header({ cartCount, setShowCart }) {
  return (
    <div className="header">
      <h1>🍕 FoodZone</h1>
      <div className="cart-icon" onClick={() => setShowCart(true)}>
        🛒 Cart <span className="cart-count">{cartCount}</span>
      </div>
    </div>
  );
}

export default Header;