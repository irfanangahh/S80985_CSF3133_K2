// Cart data: two lists, one for names and one for prices
var cartNames = [];
var cartPrices = [];

var cartCount = document.getElementById("cartCount");
var cartList = document.getElementById("cartList");
var cartTotal = document.getElementById("cartTotal");
var toastText = document.getElementById("toastText");
var cartToast = document.getElementById("cartToast");

// Update the badge, the list in the modal and the total
function updateCart() {
  var total = 0;
  cartList.innerHTML = "";

  for (var i = 0; i < cartNames.length; i++) {
    var item = document.createElement("li");
    item.className = "list-group-item d-flex justify-content-between";
    item.innerHTML = "<span>" + cartNames[i] + "</span><span>RM " + cartPrices[i].toFixed(2) + "</span>";
    cartList.appendChild(item);
    total = total + cartPrices[i];
  }

  if (cartNames.length === 0) {
    cartList.innerHTML = "<li class='list-group-item'>Your cart is empty.</li>";
  }

  cartCount.textContent = cartNames.length;
  cartTotal.textContent = total.toFixed(2);
}

// Add to Cart buttons
var buttons = document.querySelectorAll(".add-btn");

for (var i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    var name = this.getAttribute("data-name");
    var price = Number(this.getAttribute("data-price"));

    cartNames.push(name);
    cartPrices.push(price);
    updateCart();

    // Show the toast
    toastText.textContent = name + " was added to your cart.";
    var toast = bootstrap.Toast.getOrCreateInstance(cartToast);
    toast.show();
  });
}

// Show the empty message when the page loads
updateCart();