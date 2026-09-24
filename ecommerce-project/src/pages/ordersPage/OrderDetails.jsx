import axios from "axios";
import dayjs from "dayjs";
import buyAgainIcon from '../../assets/images/icons/buy-again.png';
import { Fragment } from "react";
import { Link } from "react-router";

export function OrderDetails({ order, loadCart }) {

  return (
    <div className="order-details-grid">
      {order.products.map((orderProduct) => {
        const totalDeliveryTimeMs = orderProduct.estimatedDeliveryTimeMs - order.orderTimeMs;//total time required for delivery
        const timePassedMs = dayjs().valueOf() - order.orderTimeMs; //calculate the amount of time that has passed since creating the order

        const deliveryProgressPercent = (timePassedMs / totalDeliveryTimeMs) * 100;

        const addToCart = async () => {
          await axios.post("/api/cart-items", {
            productId: orderProduct.product.id,
            quantity: 1
          });
      
          await loadCart();
        }

        return (
          <Fragment key={orderProduct.product.id}>
            <div className="product-image-container">
              <img src={orderProduct.product.image} />
            </div>

            <div className="product-details">
              <div className="product-name">{orderProduct.product.name}</div>
              <div className="product-delivery-date">
                {deliveryProgressPercent >= 100 ? 
                    `Delivered on: ${dayjs(orderProduct.estimatedDeliveryTimeMs).format("MMMM D")}`:
                    `Arriving on: ${dayjs(orderProduct.estimatedDeliveryTimeMs).format("MMMM D")}`
                }
              </div>
              <div className="product-quantity">
                Quantity: {orderProduct.quantity}
              </div>
              <button className="buy-again-button button-primary">
                <img className="buy-again-icon" src={buyAgainIcon} />
                <span className="buy-again-message" onClick={addToCart}>
                  Add to Cart
                </span>
              </button>
            </div>

            <div className="product-actions">
              <Link to={`/tracking/${order.id}/${orderProduct.product.id}`}>
                <button className="track-package-button button-secondary">
                  Track package
                </button>
              </Link>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
