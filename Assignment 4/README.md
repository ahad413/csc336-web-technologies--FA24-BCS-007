# Assignment 4 - A Real Backend: API, Database, and Login

## Reference Site
- Same reference site as Assignment 2: Dawlance Pakistan (https://www.dawlance.com.pk/)

## Stack
- Backend: Node.js + Express (REST API)
- Database: PostgreSQL
- Login: passwords hashed with bcrypt, login token (JWT) sent in the `Authorization` header
- Frontend: HTML, CSS and JavaScript (Bootstrap for the layout), calls the API with `fetch`

## Folders
- `server/` - the backend (see `server/README.md` for how to run it and what database it expects)
- `frontend/` - the website. The server serves these files, so open http://localhost:3000

## How to run (short version)
1. Create an empty PostgreSQL database named `dawlance`
2. In `server/`: `npm install`, then `npm run setup`, then `npm start`
3. Open http://localhost:3000

## What changed from Assignment 3
- `products.json` is gone. The products are now in the PostgreSQL `products` table and come from `GET /api/products` and `GET /api/products/:id`
- New `login.html` and `register.html` (with `login.js`, `register.js`) that call `POST /api/auth/login` and `POST /api/auth/register`
- New `auth.js` keeps the login token and shows Login / Register or the user's name and Logout in the header
- Checkout (`checkout.js`) now sends the cart to `POST /api/orders`. Only a logged-in user can place an order
- `cart.js`, `cart-page.js` and `Style.css` are the same as Assignment 3 (the cart is still kept in the browser until the order is placed)
