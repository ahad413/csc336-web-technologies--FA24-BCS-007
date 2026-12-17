# Assignment 4 - Sign In and Sign Up Pages

## Reference Site
- Same reference site as Assignment 2 and 3: Dawlance Pakistan (https://www.dawlance.com.pk/)

## How to run
The products are loaded with `fetch`, so open the folder through a small local server (as in Assignment 3):
- VS Code: install the "Live Server" extension, right-click `index.html`, choose "Open with Live Server"
- or in a terminal inside this folder: `python -m http.server`, then open http://localhost:8000

Then open `signup.html` to create an account and `signin.html` to sign in.

## What is new in Assignment 4
- `signup.html` + `signup.js` - sign up form (name, email, password, confirm password) checked with regular expressions; a valid user is saved in the browser
- `signin.html` + `signin.js` - sign in form; the email is checked with a regular expression, then the email and password are compared with the saved users
- `auth.js` - shared by both pages: email pattern, get / save users, show / clear error

## Files that stay the same as Assignment 3
`index.html`, `product.html`, `cart.html`, `Style.css`, `products.json`, `cart.js`, `index.js`, `product.js`, `cart-page.js`, `checkout.js`

## Validation rules
- Name: letters and spaces only, at least 3 characters
- Email: text, then @, then text, then a dot, then text (and not already registered, on sign up)
- Password: at least 8 characters with a small letter, a capital letter and a number
- Confirm password: must match the password

## Note
There is no server or database, so users are stored in the browser (localStorage) and the password is saved as plain text. This is fine for a practice project but not for a real website.
