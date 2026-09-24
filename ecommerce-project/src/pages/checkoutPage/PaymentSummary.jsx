import axios from 'axios';
import { useNavigate } from 'react-router';
import { formatMoney } from "../../utils/money";


export function PaymentSummary({ paymentSummary, loadCart }) {
  const navigate = useNavigate();

  const createOrder = async () => {
    await axios.post('/api/orders');
    await loadCart();

    navigate('/orders');
  }

  return(
    <>
    {paymentSummary && (
        <div className="payment-summary">
          <div className="payment-summary-title">
            Payment Summary
          </div>

          <div className="payment-summary-row">
            <div
              data-testid='total-items'
            >
              Items ({paymentSummary.totalItems}):
            </div>
            <div 
              className="payment-summary-money"
              data-testid="product-cost"
            >
              {formatMoney(paymentSummary.productCostCents)}
            </div>
          </div>

          <div className="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div 
              className="payment-summary-money"
              data-testid="shipping-cost"
            >
              {formatMoney(paymentSummary.shippingCostCents)}
            </div>
          </div>

          <div className="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div 
              className="payment-summary-money"
              data-testid="total-before-tax"
            >
              {formatMoney(paymentSummary.totalCostBeforeTaxCents)}
            </div>
          </div>

          <div className="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div 
              className="payment-summary-money"
              data-testid="tax-cost"
            >
              {formatMoney(paymentSummary.taxCents)}
            </div>
          </div>

          <div className="payment-summary-row total-row">
            <div>Order total:</div>
            <div 
              className="payment-summary-money"
              data-testid="total-cost"
            >
              {formatMoney(paymentSummary.totalCostCents)}
            </div>
          </div>

          <button 
            className="place-order-button button-primary" 
            data-testid="place-order-button"
            onClick={createOrder}
            >
            Place your order
          </button>
        </div>
    )}
    </>
  )
}