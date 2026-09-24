import axios from 'axios';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { Header } from '../../components/Header';
import './Tracking.css';

export function Tracking({ cart }) {
  const {orderId, productId} = useParams();
  const [order, setOrder] = useState(null);
  
  useEffect(() => {
    const fetchTrackinData = async () => {
      const reponse = await axios.get(`/api/orders/${orderId}?expand=products`)
      setOrder(reponse.data)
    }
    fetchTrackinData();
  }, [orderId])

  if(!order) { return null;}

  return(
    <>
      <link rel="icon" type="image/svg+xml" href="/tracking-favicon.png" />
      <title>Tracking</title>

      <Header cart={cart} />

      <div className="tracking-page">
        <div className="order-tracking">
          <Link className="back-to-orders-<Link <Link-primary" to="/orders">
            View all orders
          </Link>

          <div className="delivery-date">
            {dayjs(order.orderTimeMs).format('dddd, MMMM D')}
          </div>

          {order.products.map((orderProduct) => {
            if(productId === orderProduct.product.id){
              const totalDeliveryTimeMs = orderProduct.estimatedDeliveryTimeMs - order.orderTimeMs;//total time required for delivery
              const timePassedMs = dayjs().valueOf() - order.orderTimeMs; //calculate the amount of time that has passed since creating the order

              const deliveryProgressPercent = (timePassedMs / totalDeliveryTimeMs) * 100;

              let isPreparing, isShipped, isDelivered;
              if ( deliveryProgressPercent < 33 ) {
                isPreparing = true;
              } else if( deliveryProgressPercent >= 33 && deliveryProgressPercent < 100 ) {
                isShipped = true;
              } else if(deliveryProgressPercent >= 100) {
                isDelivered = true;
              }

              return(
                <>
                  <div className="product-info">
                    {orderProduct.product.name}
                  </div>

                  <div className="product-info">
                    Quantity: {orderProduct.quantity}
                  </div>

                  <img className="product-image" src={orderProduct.product.image} />

                  <div className="progress-labels-container">
                    <div className={`progress-label ${isPreparing && "current-status"}`}>
                      Preparing
                    </div>
                    <div className={`progress-label ${isShipped && "current-status"}`}>
                      Shipped
                    </div>
                    <div className={`progress-label ${isDelivered && "current-status"}`}>
                      Delivered
                    </div>
                  </div>

                  <div className="progress-bar-container">
                    <div className="progress-bar" style={{width : `${deliveryProgressPercent}%` }}></div>
                  </div>
                </>
              )
            }
          })}

        </div>
      </div>
    </>
  )
};