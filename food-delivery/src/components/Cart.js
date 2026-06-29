import React from 'react';

function Cart({ cartItems, setShowCart, removeFromCart, updateQuantity, setCartItems, setToast }) {
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const placeOrder = () => {
    setToast('Order placed successfully! 🎉');
    setCartItems([]);
    setShowCart(false);
  };

  return (
    <div className="cart-overlay" onClick={() => setShowCart(false)}>
      <div className="cart" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="close-btn" onClick={() => setShowCart(false)}>✕</button>
        </div>
        
        <div className="cart-items">
          {cartItems.length === 0? (
            <p className="empty-cart">Cart is empty</p>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.img} alt={item.name} className="cart-img" />
                <div className="item-details">
                  <h4>{item.name}</h4>
                  <p>₹{item.price}</p>
                </div>
                <div className="quantity">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>🗑️</button>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <h3>Total: ₹{total}</h3>
            <button className="order-btn" onClick={placeOrder}>
              Place Order ₹{total}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;