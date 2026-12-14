
// LOAD CART ITEMS FROM LOCAL STORAGE

let cart = JSON.parse(localStorage.getItem("spiceGardenCart")) || [];

const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

const checkoutButton = document.getElementById("checkoutButton");
const checkoutSection = document.getElementById("checkout-section");
const checkoutForm = document.getElementById("checkoutForm");


// DISPLAY CART ITEMS

function displayCart() {

    cartItems.innerHTML = "";

    let totalAmount = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty! Please add food items.</p>";

        cartTotal.textContent = "0";

        checkoutButton.disabled = true;

        localStorage.setItem("spiceGardenCart", JSON.stringify(cart));

        return;
    }

    checkoutButton.disabled = false;

    cart.forEach((item, index) => {

        totalAmount += item.price * item.quantity;

        const itemElement = document.createElement("div");

        itemElement.className = "cart-item";

        itemElement.innerHTML = `
            <div>
                <h4>${item.name}</h4>
                <p>Price: ₹${item.price}</p>
                <p>Subtotal: ₹${item.price * item.quantity}</p>
            </div>

            <div class="quantity-controls">
                <button class="quantity-btn"
                    data-action="decrease"
                    data-index="${index}">-</button>

                <span>${item.quantity}</span>

                <button class="quantity-btn"
                    data-action="increase"
                    data-index="${index}">+</button>
            </div>

            <button class="remove-btn"
                data-action="remove"
                data-index="${index}">
                Remove
            </button>
        `;

        cartItems.appendChild(itemElement);

    });

    cartTotal.textContent = totalAmount;

    localStorage.setItem("spiceGardenCart", JSON.stringify(cart));
}


// QUANTITY AND REMOVE BUTTONS

cartItems.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const index = Number(button.dataset.index);
    const action = button.dataset.action;

    if (action === "increase") {

        cart[index].quantity++;

    } else if (action === "decrease") {

        cart[index].quantity--;

        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }

    } else if (action === "remove") {

        cart.splice(index, 1);

    }

    displayCart();

});


// PROCEED TO CHECKOUT

checkoutButton.addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    checkoutSection.hidden = false;

    checkoutSection.scrollIntoView({
        behavior: "smooth"
    });

});


// CONFIRM ORDER

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const customerName =
        document.getElementById("customerName").value.trim();

    const customerPhone =
        document.getElementById("customerPhone").value.trim();

    const customerAddress =
        document.getElementById("customerAddress").value.trim();

    const paymentMethod =
        document.getElementById("paymentMethod").value;

    const totalAmount = cart.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );

    // SAVE ORDER DETAILS BEFORE CLEARING CART

    const orderDetails = {
        customerName: customerName,
        customerPhone: customerPhone,
        customerAddress: customerAddress,
        paymentMethod: paymentMethod,
        items: cart.map(item => ({ ...item })),
        totalAmount: totalAmount,
        orderDate: new Date().toLocaleString()
    };

    localStorage.setItem(
        "spiceGardenLastOrder",
        JSON.stringify(orderDetails)
    );
    // SAVE ALL PREVIOUS ORDERS

let orderHistory =
    JSON.parse(localStorage.getItem("spiceGardenOrders")) || [];

orderHistory.unshift(orderDetails);

localStorage.setItem(
    "spiceGardenOrders",
    JSON.stringify(orderHistory)
);

    // CLEAR CART

    cart = [];

    localStorage.setItem("spiceGardenCart", JSON.stringify(cart));

    // GO TO ORDER CONFIRMATION PAGE

    window.location.href = "order-success.html";

});


// INITIAL DISPLAY

displayCart();
