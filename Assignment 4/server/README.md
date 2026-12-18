# Server (Node.js + Express + PostgreSQL)

## What it expects
- Node.js 18 or newer
- PostgreSQL running on localhost, port 5432
- A database named `dawlance` (the tables are created by the setup step)
- The user and password are set in `db.js` (default: user `postgres`, password `postgres`).
  Change the password there if yours is different.

## How to run
1. Create the empty database once (in psql or pgAdmin): `CREATE DATABASE dawlance;`
2. In this `server/` folder run:
   - `npm install`
   - `npm run setup`   (creates the tables and adds the 8 products)
   - `npm start`
3. Open http://localhost:3000 in the browser (the server also serves the frontend).

## Files
- `server.js` - creates the app, adds the middleware, connects the routes
- `middleware.js` - custom middleware: `logRequest` (logger) and `requireLogin` (token check)
- `db.js` - PostgreSQL connection
- `schema.sql` - the 4 tables: users, products, orders, order_items
- `setup-db.js` - runs schema.sql and inserts the products
- `routes/products.js`, `routes/auth.js`, `routes/orders.js` - the API routes

## API
| Method | Address | Login needed | Success | Errors |
|---|---|---|---|---|
| GET | /api/products | no | 200 list | 500 |
| GET | /api/products/:id | no | 200 product | 400, 404 |
| POST | /api/auth/register | no | 201 user created | 400, 409 |
| POST | /api/auth/login | no | 200 token + user | 400, 401 |
| POST | /api/orders | yes (Bearer token) | 201 order id + total | 400, 401, 404 |
