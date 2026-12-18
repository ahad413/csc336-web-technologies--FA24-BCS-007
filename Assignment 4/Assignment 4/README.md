# Assignment 4 - A Real Backend: API, Database, and Login

## Reference Site
- Same reference site as Assignment 2: Dawlance Pakistan (https://www.dawlance.com.pk/)

## Stack
- Backend: Node.js + Express (REST API)
- Database: MongoDB through the Mongoose ODM
- Login: passwords hashed with bcrypt, login token (JWT) sent in the `Authorization` header
- Frontend: HTML, CSS and JavaScript (Bootstrap for the layout), calls the API with `fetch`

## Folders
- `server/` - the backend (see `server/README.md` for how to run it and what database it expects)
- `frontend/` - the website. The server serves these files, so open http://localhost:3000

## How to run
1. Install Node.js 20.19 or newer and MongoDB Community Server, and make sure the MongoDB service is running.
2. Open a terminal in this `Assignment 4` folder and run `npm install`.
3. Run `node server.js` (or `npm start`).
4. Open http://localhost:3000. The server connects to MongoDB at `mongodb://127.0.0.1:27017/dawlance` and seeds the products automatically.

## What changed from Assignment 3
- `products.json` is gone. The products are now stored in the MongoDB `products` collection and come from `GET /api/products` and `GET /api/products/:id`
- New `login.html` and `register.html` (with `login.js`, `register.js`) that call `POST /api/auth/login` and `POST /api/auth/register`
- New `auth.js` keeps the login token and shows Login / Register or the user's name and Logout in the header
- Checkout (`checkout.js`) now sends the cart to `POST /api/orders`. Only a logged-in user can place an order
- `cart.js`, `cart-page.js` and `Style.css` are the same as Assignment 3 (the cart is still kept in the browser until the order is placed)

## API routes
| Method | Route | Success | Notes |
|---|---|---|---|
| GET | `/api/products` | 200 | Lists products from MongoDB |
| GET | `/api/products/:id` | 200 | Returns one product; 400 for an invalid id, 404 if missing |
| POST | `/api/auth/register` | 201 | Creates a user with a bcrypt-hashed password |
| POST | `/api/auth/login` | 200 | Returns a JWT; invalid credentials return 401 |
| POST | `/api/orders` | 201 | Requires `Authorization: Bearer <token>`; saves an order linked to the logged-in user |
