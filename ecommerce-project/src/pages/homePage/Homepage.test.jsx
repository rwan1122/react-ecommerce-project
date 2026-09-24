import { it, expect, describe, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react'; //renders a component in a fake web page
import { MemoryRouter } from 'react-router'; //is specifically for testing
import userEvent from '@testing-library/user-event'; //lets us simulate events like click
import axios from 'axios'; //because of vi.mock('axios') this is a fake version of axios
import { HomePage } from './HomePage.jsx';

vi.mock('axios');

describe('Homepage component', () => {
  let loadCart;

  beforeEach(() => {
    loadCart = vi.fn();

    axios.get.mockImplementation(async (urlPath) => {
      if(urlPath === '/api/products') {
        return({
          data: [
            {
              id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
              image: "images/products/athletic-cotton-socks-6-pairs.jpg",
              name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
              rating: {
                stars: 4.5,
                count: 87
              },
              priceCents: 1090,
              keywords: ["socks", "sports", "apparel"]
            },
            {
              id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
              image: "images/products/intermediate-composite-basketball.jpg",
              name: "Intermediate Size Basketball",
              rating: {
                stars: 4,
                count: 127
              },
              priceCents: 2095,
              keywords: ["sports", "basketballs"]
            },
          ]
        })
      }
    })

    render(
      <MemoryRouter> //the Link element in HomePage doesn't work without BrowserRouter which is in main.jsx or MemoryRouter which is specifically for tests like here
        <HomePage cart={[]} loadCart={loadCart}/>
      </MemoryRouter>
    )
  })

  it('displays the products correctly', async () => {
    const productContainers = await screen.findAllByTestId('product-container') //find does the same thing as get, but it will wait until it finds this element. So this is useful when our component needs to load something and we need to wait for it to load.
    expect(
      within(productContainers[0]).getByText('Black and Gray Athletic Cotton Socks - 6 Pairs')
    ).toBeInTheDocument();

    expect(
      within(productContainers[1]).getByText('Intermediate Size Basketball')
    ).toBeInTheDocument();
  })

  it('Add to cart buttons work', async () => {
    const productContainers = await screen.findAllByTestId('product-container')
    const user = userEvent.setup();
    const firstQuantitySelector = within(productContainers[0]).getByTestId('quantity-selector')
    const secondQuantitySelector = within(productContainers[1]).getByTestId('quantity-selector')
    const firstButton = within(productContainers[0]).getByTestId('add-to-cart-button')
    const secondButton = within(productContainers[1]).getByTestId('add-to-cart-button')
    await user.selectOptions(firstQuantitySelector, '2')
    await user.click(firstButton);
    await user.selectOptions(secondQuantitySelector, '3')
    await user.click(secondButton);

    expect(axios.post).toHaveBeenNthCalledWith(1 ,
      '/api/cart-items',
      {
        productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
        quantity: 2
      });

    expect(axios.post).toHaveBeenNthCalledWith(2 ,
      '/api/cart-items',
      {
        productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
        quantity: 3
      });

    expect(loadCart).toHaveBeenCalledTimes(2);
  })
})