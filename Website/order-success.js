
// GET SAVED ORDER DETAILS

const order = JSON.parse(
    localStorage.getItem("spiceGardenLastOrder")
);

const customerDetails = document.getElementById("customerDetails");
const orderedItems = document.getElementById("orderedItems");
const orderTotal = document.getElementById("orderTotal");


// CHECK WHETHER ORDER EXISTS

if (!order || !Array.isArray(order.items) || order.items.length === 0) {

    document.querySelector(".order-page").innerHTML = `
        <h1>No Recent Order Found!</h1>
        <p>Please add food items and place an order.</p>
        <a href="menu.html" class="back-menu">Go to Menu</a>
    `;

} else {

    // CUSTOMER INFORMATION

    const details = [
        ["Customer Name", order.customerName],
        ["Phone Number", order.customerPhone],
        ["Delivery Address", order.customerAddress],
        ["Payment Method", order.paymentMethod],
        ["Order Date", order.orderDate]
    ];

    details.forEach(([label, value]) => {

        const paragraph = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = label + ": ";

        paragraph.appendChild(strong);
        paragraph.appendChild(
            document.createTextNode(value || "")
        );

        customerDetails.appendChild(paragraph);

    });


    // DISPLAY ORDERED FOOD ITEMS

    order.items.forEach(item => {

        const itemElement = document.createElement("div");

        itemElement.className = "order-item";

        const name = document.createElement("strong");
        name.textContent = item.name;

        const quantity = document.createElement("span");
        quantity.textContent = "Quantity: " + item.quantity;

        const price = document.createElement("span");
        price.textContent =
            "₹" + (item.price * item.quantity);

        itemElement.appendChild(name);
        itemElement.appendChild(quantity);
        itemElement.appendChild(price);

        orderedItems.appendChild(itemElement);

    });


    // DISPLAY GRAND TOTAL

    orderTotal.textContent = order.totalAmount;

}

// RESTAURANT RATING SYSTEM

let restaurantRating = 0;

const stars = document.querySelectorAll(
    "#restaurantStars button"
);

const submitRating = document.getElementById("submitRating");
const restaurantReview = document.getElementById("restaurantReview");
const ratingMessage = document.getElementById("ratingMessage");


// SELECT STAR RATING

stars.forEach(star => {

    star.addEventListener("click", () => {

        restaurantRating = Number(star.dataset.rating);

        stars.forEach(item => {
            item.classList.remove("active");
        });

        stars.forEach(item => {

            if (Number(item.dataset.rating) <= restaurantRating) {
                item.classList.add("active");
            }

        });

    });

});


// SUBMIT RATING

submitRating.addEventListener("click", () => {

    if (restaurantRating === 0) {
        ratingMessage.textContent = "Please select a star rating!";
        ratingMessage.style.color = "red";
        return;
    }

    const reviewText = restaurantReview.value.trim();

    const ratingDetails = {
        rating: restaurantRating,
        review: reviewText,
        date: new Date().toLocaleString()
    };

    let allRatings = JSON.parse(
        localStorage.getItem("spiceGardenRatings")
    ) || [];

    allRatings.push(ratingDetails);

    localStorage.setItem(
        "spiceGardenRatings",
        JSON.stringify(allRatings)
    );

    ratingMessage.textContent = "Thank you for your rating! ❤️";
    ratingMessage.style.color = "green";

    submitRating.disabled = true;
    submitRating.textContent = "Rating Submitted";

    stars.forEach(star => {
        star.disabled = true;
    });

    restaurantReview.disabled = true;

});
