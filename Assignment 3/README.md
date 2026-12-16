# Assignment 3 - Making It Interactive (Cart, Validation, Live Data)

## Reference Site
- Same reference site as Assignment 2: Dawlance Pakistan (https://www.dawlance.com.pk/)

## How to run
The products are loaded with `fetch`, and browsers do not allow `fetch` on a page opened by double-clicking the file. So the folder must be opened through a small local server:
- VS Code: install the "Live Server" extension, right-click `index.html`, choose "Open with Live Server"
- or in a terminal inside this folder: `python -m http.server`, then open http://localhost:8000

## Files
- `index.html` - homepage: navbar with cart count, banner, empty product grid
- `product.html` - product page: empty details area (opened as `product.html?id=3`)
- `cart.html` - cart table, running total, and the checkout form
- `Style.css` - my own CSS (sticky footer, footer columns, cart picture size)
- `products.json` - the 8 products (id, name, price, image, description)
- `cart.js` - on every page: the cart array, add / remove / change quantity, header count
- `index.js` - homepage: fetches products.json and builds the cards
- `product.js` - product page: fetches products.json and shows one product
- `cart-page.js` - cart page: draws the table and total
- `checkout.js` - checkout form validation with regular expressions

## What was added in Assignment 3
- Add to Cart on the homepage and the product page; the header count updates
- Cart page: change quantity, remove an item, running total (map / filter / reduce)
- Checkout form: name, email, phone and address are checked; errors block the order
- Products come from `products.json` through the Fetch API, not from HTML
- The cart is kept between pages using localStorage (JSON text)

## Responsive behaviour
- Phone (~375px): hamburger menu, 1 product per row
- Tablet (~768px): full navbar, 2 products per row
- Desktop (992px and above): 4 products per row
