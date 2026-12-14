# React Ecommerce project

A full-stack e-commerce demo: product grid, cart, checkout with delivery options, order history and a tracking page. Two apps in one repo: a React front end and an Express + Sequelize back end.

**About this project.** I built this by following the SuperSimpleDev React course (React 19 edition), and it is my first full-stack project. The base is the course's: the Express back end in `ecommerce-backend/` is the course's back end unchanged, and the React app starts from the course's e-commerce project. The lesson exercises are the part I did myself, and they are what this repo has beyond the course download: the tracking page (`src/pages/trackingPage/`), the not-found page (`src/pages/notfoundPage/`), the orders grid and order details (`src/pages/ordersPage/`), the cart item details and delivery date (`src/pages/checkoutPage/`), and the order-placement test in `PaymentSummary.test.jsx`. Some of them I wrote my own way rather than the course's: the tracking progress uses a `let` with if/else where the course uses `const`, and the orders grid and the delivery date are my own implementations.

## What the app does

- Home page: product grid, search from the header
- Add to cart with a quantity selector and an "Added" confirmation
- Checkout: cart items with quantity update and delete, delivery options, order summary (items, shipping, 10% tax, total)
- Place order: the order is saved in the database and the cart is emptied
- Orders page: past orders, expandable to show their items
- Tracking page: the delivery date and a progress bar that moves through Preparing, Shipped and Delivered from the time elapsed since the order
- 404 page for unknown routes

## Tech

**Front end:** React 19, React Router 7, Axios, Vite, plain CSS. Tests with Vitest and React Testing Library.
**Back end:** Express, Sequelize, SQLite through `sql.js` by default (saved to `database.sqlite`), or MySQL / Postgres on RDS through environment variables.

## Run locally

Two terminals:

```bash
# back end  →  http://localhost:3000
cd ecommerce-backend
npm install
npm run dev
```

```bash
# front end  →  http://localhost:5173
cd ecommerce-project
npm install
npm run dev
```

The front-end dev server proxies `/api` and `/images` to the back end on port 3000, so no CORS setup is needed in development.

## API routes

| Method | Route | What it does |
|---|---|---|
| GET | `/api/products?search=` | All products, or a case-insensitive search on name and keywords |
| GET | `/api/cart-items?expand=product` | Cart items, with product details |
| POST | `/api/cart-items` | Add a product to the cart |
| PUT | `/api/cart-items/:productId` | Change the quantity |
| DELETE | `/api/cart-items/:productId` | Remove an item |
| GET | `/api/delivery-options?expand=estimatedDeliveryTime` | Delivery options with dates |
| GET | `/api/payment-summary` | Items, shipping, tax and total for the current cart |
| GET | `/api/orders?expand=products` | Orders, newest first |
| POST | `/api/orders` | Turn the cart into an order |
| GET | `/api/orders/:orderId?expand=products` | One order |
| POST | `/api/reset` | Reset the database to the default data |

## Tests

```bash
cd ecommerce-project
npm test
```

Vitest tests for the home page, the product card, the payment summary and the money formatter.

## What I practiced

- Fetching and changing data with Axios, and keeping the cart on screen in sync with the server
- Client-side routing with React Router
- Server-side money logic: the back end calculates the total, not the browser
- Component tests with Testing Library
