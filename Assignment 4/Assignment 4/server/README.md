# Backend

This Node.js/Express REST API uses MongoDB through the Mongoose ODM and its model schemas. Use Node.js 20.19 or newer, install and start MongoDB Community Server, then run `npm install` in the Assignment 4 folder and start with `node server.js` (or `npm start`).

By default the API connects to `mongodb://127.0.0.1:27017/dawlance`, creates the Mongoose collections/indexes, and inserts the eight sample products if missing. Open <http://localhost:3000>. Set `MONGODB_URI` to use another MongoDB connection string, `PORT` to change the web port, or `JWT_SECRET` to change the token signing secret.

The models in `models/` define users, products, and orders. Passwords are bcrypt-hashed, and orders reference the authenticated user. See the Assignment 4 README for API routes.
