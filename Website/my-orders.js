
// GET ALL PREVIOUS ORDERS FROM LOCAL STORAGE

const ordersContainer = document.getElementById("ordersContainer");

const orders = JSON.parse(
    localStorage.getItem("spiceGardenOrders")
) || [];


// DISPLAY ALL ORDERS

function displayOrders() {

    ordersContainer.innerHTML = "";

    if (orders.length === 0) {
        ordersContainer.innerHTML = `
            <div class="empty-orders">
                <h2>No Orders Yet!</h2>
                <p>Your previous orders will appear here.</p>
            </div>
        `;
        return;
    }

    orders.forEach((order, index) => {

        const orderCard = document.createElement("div");
        orderCard.className = "order-card";

        const heading = document.createElement("h2");
        heading.textContent = `Order #${orders.length - index}`;

        const date = document.createElement("p");
        date.textContent = `Date: ${order.orderDate}`;

        const name = document.createElement("p");
        name.textContent = `Customer: ${order.customerName}`;

        const phone = document.createElement("p");
        phone.textContent = `Phone: ${order.customerPhone}`;

        const address = document.createElement("p");
        address.textContent = `Address: ${order.customerAddress}`;

        const payment = document.createElement("p");
        payment.textContent = `Payment: ${order.paymentMethod}`;

        const status = document.createElement("p");
        status.className = "order-status";
        status.textContent = "✓ Order Confirmed";

        const itemsHeading = document.createElement("h3");
        itemsHeading.textContent = "Ordered Items";

        orderCard.append(
            heading,
            date,
            name,
            phone,
            address,
            payment,
            status,
            itemsHeading
        );

        order.items.forEach(item => {

            const itemDetails = document.createElement("p");

            itemDetails.textContent =
                `${item.name} × ${item.quantity} = ₹${item.price * item.quantity}`;

            orderCard.appendChild(itemDetails);

        });

        const total = document.createElement("h3");
        total.className = "history-total";
        total.textContent = `Grand Total: ₹${order.totalAmount}`;

        orderCard.appendChild(total);

        ordersContainer.appendChild(orderCard);

    });
}


// LOAD ORDERS

displayOrders();
