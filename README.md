# E-commerce API

## Setup

1. Use Node.js 20.19 or newer and MongoDB. Copy `.env.example` to `.env` and set the values. `JWT_SECRET` should be a long, unique random value. For Gmail, use an app password and enable 2-Step Verification on the mailbox.
2. From this directory, run `npm install`, then `npm start` (or `npm run dev` during development).
3. Create an admin user by registering an account and changing its `role` to `admin` in a trusted MongoDB administration tool. Public registration always creates customer accounts.

Checkout uses MongoDB transactions, so MongoDB must run as a replica set (including a single-node replica set for local development).

## API

All responses are JSON. Send JWTs as `Authorization: Bearer <token>`.

- `POST /api/auth/register` — `{ "name", "email", "password" }`; emails a verification code.
- `POST /api/auth/login` — `{ "email", "password" }`; emails a login code.
- `POST /api/auth/verify-otp` — `{ "email", "otp" }`; verifies the code and returns a JWT.
- `GET /api/products` — optional `search`, `category`, `minPrice`, `maxPrice`, `page`, and `limit` query parameters.
- Admin: `POST /api/products`, `PUT /api/products/:id`, `DELETE /api/products/:id`.
- Customer: `GET /api/cart`, `POST /api/cart/items` (`productId`, `quantity`), `PATCH /api/cart/items/:productId` (`quantity`), `DELETE /api/cart/items/:productId`.
- Customer: `POST /api/orders` places an order from the active cart; `GET /api/orders` returns the customer's history.
- Admin: `GET /api/orders` lists orders; `PATCH /api/orders/:id/status` updates `orderStatus` (`Pending`, `Processing`, `Shipped`, `Delivered`, or `Cancelled`).

The API uses `CLIENT_ORIGIN` for browser CORS access. Set it to the exact frontend origin; omit it to disable cross-origin browser access.

## Frontend demo

The React and Vite frontend lives in `frontend/` and currently uses static data and browser `localStorage`; it does not call the backend API.

1. From `frontend/`, run `npm install`, then `npm run dev`.
2. Open the Vite URL shown in the terminal.
3. Use any email and password on the sign-in form. Choose **Admin** to open the protected demo dashboard, or register/sign in as a customer.
4. Enter any six digits on the OTP screen. Product edits and cart contents are saved in the browser.
