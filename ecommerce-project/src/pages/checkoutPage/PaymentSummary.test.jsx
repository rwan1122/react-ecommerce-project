import { it, expect, describe, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react'; //renders a component in a fake web page
import { MemoryRouter, useLocation } from 'react-router'; //is specifically for testing
import userEvent from '@testing-library/user-event'; //lets us simulate events like click
import axios from 'axios'; //because of vi.mock('axios') this is a fake version of axios
import { PaymentSummary } from './PaymentSummary.jsx';

vi.mock('axios');

describe('PaymentSummary component', () => {
  let loadCart;
  let paymentSummary;
  let user;

  beforeEach(() => {
    loadCart = vi.fn();
    user = userEvent.setup();

    paymentSummary = {
      totalItems: 8,
      productCostCents: 15024,
      shippingCostCents: 0,
      totalCostBeforeTaxCents: 15024,
      taxCents: 1502,
      totalCostCents: 16526
    }

    function Location() {
      const location = useLocation();
      return(
        <div 
          data-testid="url-path"
        >
          {location.pathname}
        </div>
      )
    }

    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart}/>
        <Location />
      </MemoryRouter>
    )
  });

  it('displays the payment summary correctly', () => {
    expect(
      screen.getByTestId('total-items')
    ).toHaveTextContent('8');

    expect(
      screen.getByTestId('product-cost')
    ).toHaveTextContent('$150.24');

    expect(
      screen.getByTestId('shipping-cost')
    ).toHaveTextContent('$0.00');

    expect(
      screen.getByTestId('total-before-tax')
    ).toHaveTextContent('$150.24');

    expect(
      screen.getByTestId('tax-cost')
    ).toHaveTextContent('$15.02');

    expect(
      screen.getByTestId('total-cost')
    ).toHaveTextContent('$165.26');
  })

  it('places an order', async () => {
    const placeOrderButton = screen.getByTestId('place-order-button');
    await user.click(placeOrderButton);

    expect(axios.post).toHaveBeenCalledWith('/api/orders');
    expect(loadCart).toHaveBeenCalled();
    expect(screen.getByTestId('url-path')).toHaveTextContent('/orders');
  })
})
