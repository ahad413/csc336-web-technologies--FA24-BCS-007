# Lab Final: Dawlance shop (Express + MongoDB)
**Name:** Muhammad Ahad Ata  **Roll no:** FA24-BCS-007
**N = 7, P = (7 mod 5) + 8 = 10, Q = (7 mod 5) + 3 = 5, T = 7 x 100 = Rs. 700**

## Run
1. Copy `.env.example` to `.env` and set `MONGO_URI`, `SESSION_SECRET` (and optionally `PORT`).
2. `npm install`, `npm run seed`, `npm start`

## Routes
- `GET /` home page
- `GET /products/:id` product page
- `GET /cart` cart page
- `POST /cart/add/:id` add to cart
- `POST /cart/update/:id` change quantity
- `POST /cart/remove/:id` remove item
- `POST /cart/clear` empty cart

## Files changed
- Removed (converted to EJS): `index.html`, `Product.html`
- Moved: `Style.css` to `public/Style.css`
- Added: `app.js`, `config.js`, `seed.js`, `package.json`, `package-lock.json`, `.env.example`, `.gitignore`, `README.md`, `models/Product.js`, `middleware/index.js`, `routes/shop.js`, `routes/cart.js`, `views/index.ejs`, `views/product.ejs`, `views/cart.ejs`, `views/error.ejs`, `views/partials/header.ejs`, `views/partials/footer.ejs`

## AI tools used
Claude
