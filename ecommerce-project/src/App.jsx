import axios from 'axios';
import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router';
import { HomePage } from './pages/homePage/HomePage.jsx';
import { Checkout } from './pages/checkoutPage/Checkout.jsx';
import { Orders } from './pages/ordersPage/Orders.jsx';
import { Tracking } from './pages/trackingPage/Tracking.jsx';
import { Notfound } from './pages/notfoundPage/NotfoundPage.jsx';
import './App.css'

function App() {
  const [cart, setCart] = useState([]);

  const loadCart = async () => {
    const response = await axios.get('/api/cart-items?expand=product');
    setCart(response.data);
  } 

  useEffect(() => {
    loadCart();
  },[cart])


  return (
    <>
      <Routes>
        <Route 
          index 
          element={<HomePage cart={cart} loadCart={loadCart}/>}
        />
        <Route
          path='/checkout' 
          element={<Checkout cart={cart} loadCart={loadCart}/>}
        />
        <Route
          path='/orders'
          element={<Orders cart={cart}  loadCart={loadCart}/>}
        />
        <Route
          path='/tracking/:orderId/:productId'
          element={<Tracking cart={cart} />}
        />
        <Route
          path='*'
          element={<Notfound cart={cart} />}
        />
      </Routes>
    </>
  )
}

export default App
