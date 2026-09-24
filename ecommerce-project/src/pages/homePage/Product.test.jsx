import { it, expect, describe, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react'; //renders a component in a fake web page
import userEvent from '@testing-library/user-event'; //lets us simulate events like click
import axios from 'axios'; //because of vi.mock('axios') this is a fake version of axios
import { Product } from './Product.jsx';

vi.mock('axios') //this mocks the entire axios package this means that when we're testing, when we import from axios we will get a fake version of axios instead

describe('Product component', () => {
  let product;
  let loadCart;
  let user; 


  beforeEach(() => {
    product = {
      id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      image: "images/products/athletic-cotton-socks-6-pairs.jpg",
      name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
      rating: {
        stars: 4.5,
        count: 87
      },
      priceCents: 1090,
      keywords: ["socks", "sports", "apparel"]
    };

    loadCart = vi.fn(); //creates a fake function that doesn't do anything (mock)
    //this will prevent our component from accidentally contacting the backend in our tests

    render(<Product product={product} loadCart={loadCart} />)

    user = userEvent.setup();
  });

  it('displays the product details correctly', () => {
    expect(
      screen.getByText('Black and Gray Athletic Cotton Socks - 6 Pairs')
    ).toBeInTheDocument();

    expect(
      screen.getByText('$10.90')
    ).toBeInTheDocument();

    expect(
      screen.getByTestId('product-image')
    ).toHaveAttribute('src','images/products/athletic-cotton-socks-6-pairs.jpg');

    expect(
      screen.getByTestId('product-rating-stars-image')
    ).toHaveAttribute('src', '/images/ratings/rating-45.png');

    expect(
      screen.getByText('87')
    ).toBeInTheDocument();
  });

  it('adds a product to the cart', async () => {
    const addToCartButton = screen.getByTestId('add-to-cart-button')
    await user.click(addToCartButton); //this simulates a click event

    expect(axios.post).toHaveBeenCalledWith(
      '/api/cart-items',
      {
        productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
        quantity: 1
      }
    );

    expect(loadCart).toHaveBeenCalled();
  })

  it('can select a quantity', async () => {
    const quantitySelector = screen.getByTestId('quantity-selector');
    const addToCartButton = screen.getByTestId('add-to-cart-button')
    await user.selectOptions(quantitySelector, '3')
    await user.click(addToCartButton);

    expect(quantitySelector).toHaveValue('3');

    expect(axios.post).toHaveBeenCalledWith(
      '/api/cart-items',
      {
        productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
        quantity: 3
      }
    );

    expect(loadCart).toHaveBeenCalled();
  })
})