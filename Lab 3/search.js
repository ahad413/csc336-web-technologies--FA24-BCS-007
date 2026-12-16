// Select the search box, the product list, and the no-results message.
var searchInput = document.getElementById("search-input");
var productList = document.getElementById("product-list");
var noResultsMessage = document.getElementById("no-results-message");

// The hardcoded list of 10 product names.
var products = [
  "Refrigerator",
  "Washing Machine",
  "Microwave Oven",
  "Air Conditioner",
  "Water Dispenser",
  "Deep Freezer",
  "Electric Kettle",
  "Ceiling Fan",
  "Vacuum Cleaner",
  "Rice Cooker"
];

// Clear the list, then add one list item for each product name given.
function showProducts(productNames) {
  productList.innerHTML = "";

  productNames.forEach(function (productName) {
    var listItem = document.createElement("li");
    listItem.textContent = productName;
    productList.appendChild(listItem);
  });
}

// Read the typed text and keep only the products whose name contains it.
function filterProducts() {
  var typedText = searchInput.value.toLowerCase();

  var matchingProducts = products.filter(function (productName) {
    return productName.toLowerCase().includes(typedText);
  });

  showProducts(matchingProducts);

  // Show a message only when nothing matched.
  if (matchingProducts.length === 0) {
    noResultsMessage.textContent = "No products found.";
  } else {
    noResultsMessage.textContent = "";
  }
}

// Show all products when the page first loads.
showProducts(products);

// Filter the list every time the user types or deletes a character.
searchInput.addEventListener("input", filterProducts);
