// ===== middleware.js =====
// Two custom middleware functions.
// A middleware gets (req, res, next). It can look at the request, stop it with a response,
// or call next() to pass the request on to the next step.

const jwt = require("jsonwebtoken");

// The secret used to sign login tokens. Anyone who knows it could make fake tokens.
const JWT_SECRET = process.env.JWT_SECRET || "dawlance-practice-secret";

// Middleware 1: the request logger. It prints one line for every request.
function logRequest(req, res, next) {
  console.log(new Date().toISOString() + "  " + req.method + "  " + req.url);
  next();
}

// Middleware 2: the login check. Routes that use it only work for a logged-in user.
// The browser sends the token in a header:  Authorization: Bearer <token>
function requireLogin(req, res, next) {
  const authHeader = req.headers.authorization;

  // No header, or it does not start with "Bearer ": the user is not logged in.
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Please log in first." });
  }

  // Cut off the word "Bearer " to get only the token.
  const token = authHeader.slice(7);

  try {
    // verify checks the signature and the expiry time. It throws an error if the token is bad.
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = { id: payload.id, name: payload.name, email: payload.email };
    next();
  } catch (error) {
    return res.status(401).json({ error: "Your login is not valid or has expired. Please log in again." });
  }
}

module.exports = { logRequest, requireLogin, JWT_SECRET };
