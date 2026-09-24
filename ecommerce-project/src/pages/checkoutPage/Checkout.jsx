import axios from "axios";
import { useState, useEffect } from 'react';
import { CheckoutHeader } from "./CheckoutHeader.jsx";
import { OrderSummary } from './OrderSummary.jsx';
import { PaymentSummary } from './PaymentSummary.jsx';
import './Checkout.css';

export function Checkout({ cart, loadCart }) {
  const [deliveryOptions, setDeliveryOptios] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);

  useEffect(() => {
    const fetchDeliveryOptionsData = async () => {
      const response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime');
      setDeliveryOptios(response.data);
    }

    fetchDeliveryOptionsData();
  }, [])

  useEffect(() => {
    const fetchPaymentSummaryData = async () => {
      const response = await axios.get('/api/payment-summary');
      setPaymentSummary(response.data);
    }
    
    fetchPaymentSummaryData();
  }, [cart])

window.axios = axios;
  
  
  return(
    <>
      <link rel="icon" type="image/svg+xml" href="/cart-favicon.png" />
      <title>Checkout</title>

      <CheckoutHeader cart={cart}/>

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">

          <OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart}/>

          <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart}/>
        </div>
      </div>
    </>
  )
};