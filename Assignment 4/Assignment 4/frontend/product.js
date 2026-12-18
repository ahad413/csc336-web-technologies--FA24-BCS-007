// ===== product.js (product page) =====
// Reads the product id from the web address, asks the API for that one product,
// shows it, and makes "Add to Cart" work.

const productDetails = document.getElementById("product-details");
const productMessage = document.getElementById("product-message");

// The web address looks like product.html?id=3. This reads the number after id=
const addressParameters = new URLSearchParams(window.location.search);
let wantedId = Number(addressParameters.get("id"));

// If there is no id in the address, show product 1.
if (!wantedId) {
  wantedId = 1;
}

// Show the image, name, price, description, quantity box and button of one product.
function showProduct(currentProduct) {
  document.title = currentProduct.name + " | Dawlance";

  productDetails.innerHTML = `
    <div class="col-12 col-md-6">
      <img src="${currentProduct.image}" class="img-fluid" alt="${currentProduct.name}" />
    </div>

    <div class="col-12 col-md-6">
      <h1>${currentProduct.name}</h1>
      <p class="text-danger fw-bold fs-3">${formatPrice(currentProduct.price)}</p>
      <p>${currentProduct.description}</p>

      <label for="quantity" class="form-label">Quantity:</label>
      <input type="number" id="quantity" value="1" min="1" max="10" class="form-control mb-3" />

      <button class="btn btn-danger btn-lg" id="add-to-cart-button">Add to Cart</button>
    </div>
  `;

  // The button and the input exist only now, so we select them now.
  const addButton = document.getElementById("add-to-cart-button");
  const quantityInput = document.getElementById("quantity");

  // When the button is clicked, add this product with the typed quantity.
  addButton.addEventListener("click", () => {
    addToCart(currentProduct, quantityInput.value);
  });
}

// Ask the API for the product with this id: /api/products/3
fetch("/api/products/" + wantedId)
  .then((response) => {
    // The API answers 404 when there is no product with this id.
    if (response.status === 404) {
      productMessage.innerHTML = 'Product not found. <a href="index.html">Back to products</a>';
      return null;
    }

    if (!response.ok) {
      throw new Error("The server answered with status " + response.status);
    }

    return response.json();
  })
  .then((data) => {
    // data is null when the product was not found (the message is already shown).
    if (data !== null) {
      showProduct(data);
    }
  })
  .catch((error) => {
    productMessage.textContent = "Sorry, the product could not be loaded.";
    console.log("Fetch problem:", error);
  });
