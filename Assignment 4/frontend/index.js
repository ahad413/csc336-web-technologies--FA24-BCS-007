// ===== index.js (homepage) =====
// Gets the products from the API with fetch, builds the product cards,
// and makes "Add to Cart" work.

const productGrid = document.getElementById("product-grid");
const productsMessage = document.getElementById("products-message");

// This array will hold the products after they arrive from the API.
let products = [];

// Build one card for each product and put all the cards in the grid.
function showProducts() {
  // map turns each product object into a piece of HTML text for one card.
  const cardsHtml = products.map((product) => {
    return `
      <div class="col">
        <div class="card h-100">
          <a href="product.html?id=${product.id}">
            <img src="${product.image}" class="card-img-top" alt="${product.name}" />
          </a>
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${product.name}</h5>
            <p class="text-danger fw-bold">${formatPrice(product.price)}</p>
            <!-- data-id stores which product this button belongs to -->
            <button class="btn btn-danger mt-auto add-to-cart-button" data-id="${product.id}">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
  });

  // join glues all the card texts together into one big text.
  productGrid.innerHTML = cardsHtml.join("");

  // The buttons only exist now, so we add the click events now.
  const addButtons = document.querySelectorAll(".add-to-cart-button");
  addButtons.forEach((button) => {
    button.addEventListener("click", handleAddButtonClick);
  });
}

// Runs when an "Add to Cart" button is clicked.
function handleAddButtonClick(event) {
  // Read the product id from the button's data-id and turn it into a number.
  const clickedId = Number(event.target.dataset.id);

  // Find the product with that id in the products array.
  const clickedProduct = products.find((product) => {
    return product.id === clickedId;
  });

  addToCart(clickedProduct, 1);
}

// Ask the API for the list of products. fetch gives a promise, and .then runs when the answer arrives.
fetch("/api/products")
  .then((response) => {
    // response.ok is false when the server answers with an error code (like 404 or 500).
    if (!response.ok) {
      throw new Error("The server answered with status " + response.status);
    }
    return response.json();
  })
  .then((data) => {
    products = data;
    productsMessage.textContent = "";
    showProducts();
  })
  .catch((error) => {
    // If something goes wrong (server not running, database problem), show a message.
    productsMessage.textContent = "Sorry, the products could not be loaded.";
    console.log("Fetch problem:", error);
  });
