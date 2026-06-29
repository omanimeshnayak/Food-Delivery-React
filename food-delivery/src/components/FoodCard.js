import React from 'react';

function FoodCard({ food, addToCart }) {
  return (
    <div className="food-card">
      <img src={food.img} alt={food.name} />
      <h3>{food.name}</h3>
      <p className="price">₹{food.price}</p>
      <button onClick={() => addToCart(food)}>Add to Cart</button>
    </div>
  );
}

export default FoodCard;