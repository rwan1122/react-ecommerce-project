import { Link, NavLink, useNavigate } from 'react-router';
import { useState } from 'react';
import logoWhite from "../assets/images/logo-white.png";
import searchIcon from "../assets/images/icons/search-icon.png";
import cartIcon from "../assets/images/icons/cart-icon.png";
import './Header.css';

export function Header({ cart }) {
  let totalQuantity = 0;

  cart.forEach((cartItem) => {
    totalQuantity += cartItem.quantity;
  })

  const navigate = useNavigate();
  const [ inputText, setInputText ] = useState();

  function searchInput() {
    navigate(`/?search=${inputText}`)
  }

  return(
    <>
      <div className="header">
        <div className="left-section">
          <NavLink to="/" className="header-link">
            <img className="logo"
              src={logoWhite} />
            <img className="mobile-logo"
              src="../assets/images/mobile-logo-white.png" />
          </NavLink>
        </div>

        <div className="middle-section">
          <input 
            className="search-bar"
            type="text"
            placeholder="Search" 
            value={inputText}
            onChange={(event) => {
            setInputText(event.target.value)
            }}
            onKeyDown={(event)=>{
              if(event.key === 'Enter'){
                searchInput()
              }
            }}
            />

          <button className="search-button" onClick={searchInput}>
            <img className="search-icon" src={searchIcon} />
          </button>
        </div>

        <div className="right-section">
          <NavLink className="orders-link header-link" to="/orders">

            <span className="orders-text">Orders</span>
          </NavLink>

          <NavLink className="cart-link header-link" to="/checkout">
            <img className="cart-icon" src={cartIcon} />
            <div className="cart-quantity">{totalQuantity}</div>
            <div className="cart-text">Cart</div>
          </NavLink>
        </div>
      </div>
    </>
  )
};