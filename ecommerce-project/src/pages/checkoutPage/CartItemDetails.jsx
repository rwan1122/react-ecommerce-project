import axios from 'axios'; 
import { useState } from 'react';
import { formatMoney } from '../../utils/money.js';

export function CartItemDetails({ cartItem, loadCart }) {
  const deleteCartItem = async () => {
    await axios.delete(`/api/cart-items/${cartItem.productId}`);
    await loadCart();
  }

  const [isBeingUpdated, setIsBeingUpdated] = useState(false);
  function switchBeingUpdatedState () {
    isBeingUpdated? setIsBeingUpdated(false): setIsBeingUpdated(true);
  }

  const [quantity, setQuantity] = useState(cartItem.quantity);
  
  function quantityChange(event) {
    let newQuantity = Number(event.target.value);
    setQuantity(newQuantity);
  }
  const updateQuantity = async (event) => {
    if (event.key !== 'Enter') {return};
    if (!isBeingUpdated) {return};

    await axios.put(`/api/cart-items/${cartItem.productId}`, {
      quantity
    })
    await loadCart();
    setIsBeingUpdated(false)

  }

  return (
    <>
      <img className="product-image" src={cartItem.product.image} />

      <div className="cart-item-details">
        <div className="product-name">{cartItem.product.name}</div>
        <div className="product-price">
          {formatMoney(cartItem.product.priceCents)}
        </div>
        <div className="product-quantity">
          <span>
            Quantity:{" "}
            <input 
              type="text" 
              className="quantity-input"  
              style={{display: isBeingUpdated? "inline": "none"}}
              value={quantity}
              onChange={quantityChange}
              onKeyDown={updateQuantity}
              />
            <span className="quantity-label">{cartItem.quantity}</span>
          </span>
          <span className="update-quantity-link link-primary"
            onClick={switchBeingUpdatedState}
          >
            Update
          </span>
          <span className="delete-quantity-link link-primary"
            onClick={deleteCartItem}
          >
            Delete
          </span>
        </div>
      </div>
    </>
  );
}
