// ===== routes/auth.js =====
// POST /api/auth/register -> create a user (password is hashed)
// POST /api/auth/login    -> check the password and give back a token

const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { JWT_SECRET } = require("../middleware");

const router = express.Router();

// Regular expressions (the same rules as the frontend; the server checks again
// because a user could send a request without using my form).
const namePattern = /^[A-Za-z ]{3,}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const smallLetterPattern = /[a-z]/;
const capitalLetterPattern = /[A-Z]/;
const numberPattern = /[0-9]/;

// Register a new user.
router.post("/register", async (req, res) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");

  // Check the data. Anything wrong gives 400 (bad request).
  if (!namePattern.test(name)) {
    return res.status(400).json({ error: "Name must use letters only (at least 3 letters)." });
  }
  if (!emailPattern.test(email)) {
    return res.status(400).json({ error: "Enter a valid email." });
  }
  if (password.length < 8 || !smallLetterPattern.test(password) ||
      !capitalLetterPattern.test(password) || !numberPattern.test(password)) {
    return res.status(400).json({
      error: "Password must be at least 8 characters with a small letter, a capital letter and a number."
    });
  }

  try {
    const user = new User({ name, email });
    await user.setPassword(password);
    await user.save();

    // 201 means "created".
    res.status(201).json({
      message: "Account created.",
      user: { id: user.id, name: user.name, email: user.email }
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ error: "This email is already registered." });
    }
    console.log(error);
    res.status(500).json({ error: "Server error." });
  }
});

// Log in an existing user.
router.post("/login", async (req, res) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");

  if (email === "" || password === "") {
    return res.status(400).json({ error: "Email and password are required." });
  }

  try {
    const user = await User.findOne({ email }).select("+passwordHash");

    // Same message for "no such email" and "wrong password", so nobody can guess which emails exist.
    if (!user) {
      return res.status(401).json({ error: "Incorrect email or password." });
    }

    // compare hashes the typed password and checks it against the saved hash.
    const passwordIsCorrect = await user.comparePassword(password);
    if (!passwordIsCorrect) {
      return res.status(401).json({ error: "Incorrect email or password." });
    }

    // Make a token that holds the user's id, name and email. It stops working after 2 hours.
    const token = jwt.sign(
      { id: user.id, name: user.name, email: user.email },
      JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.status(200).json({
      token: token,
      user: { id: user.id, name: user.name, email: user.email }
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Server error." });
  }
});

module.exports = router;
