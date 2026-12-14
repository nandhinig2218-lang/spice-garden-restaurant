
// FOOD SEARCH AND CATEGORY FILTER

const foodSearch = document.getElementById("foodSearch");
const categoryButtons = document.querySelectorAll(".category-filter");
const foodSections = document.querySelectorAll("section[data-category]");

let selectedCategory = "all";

function filterFoodItems() {
    const searchText = foodSearch.value.toLowerCase().trim();

    foodSections.forEach(section => {
        const sectionCategory = section.dataset.category;
        const foodCards = section.querySelectorAll(".food-card");

        let visibleCount = 0;

        const categoryMatches =
            selectedCategory === "all" ||
            selectedCategory === sectionCategory;

        foodCards.forEach(card => {
            const foodName = card.querySelector("h3").textContent.toLowerCase();
            const foodDescription = card.textContent.toLowerCase();

            const searchMatches =
                foodName.includes(searchText) ||
                foodDescription.includes(searchText);

            if (categoryMatches && searchMatches) {
                card.style.display = "";
                visibleCount++;
            } else {
                card.style.display = "none";
            }
        });

        section.style.display = visibleCount > 0 ? "" : "none";
    });
}

foodSearch.addEventListener("input", filterFoodItems);

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        selectedCategory = button.dataset.category;

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        filterFoodItems();
    });
});


// ADD TO CART

let cart = JSON.parse(localStorage.getItem("spiceGardenCart")) || [];

const cartCount = document.getElementById("cartCount");

function updateCartCount() {
    const count = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    if (cartCount) {
        cartCount.textContent = count;
    }

    localStorage.setItem("spiceGardenCart", JSON.stringify(cart));
}

document.querySelectorAll(".add-to-cart").forEach(button => {

    button.addEventListener("click", () => {

        const foodCard = button.closest(".food-card");
        const foodName = foodCard.querySelector("h3").textContent.trim();

        const foodPrice = Number(
            foodCard.querySelector(".price").textContent.replace(/[^\d.]/g, "")
        );

        const existingItem = cart.find(item => item.name === foodName);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: foodName,
                price: foodPrice,
                quantity: 1
            });
        }

        updateCartCount();

        alert(foodName + " added to cart!");
    });

});


// OPEN SEPARATE CART PAGE

const cartToggle = document.getElementById("cartToggle");

if (cartToggle) {
    cartToggle.addEventListener("click", () => {
        window.location.href = "cart.html";
    });
}


// SHOW SAVED CART COUNT WHEN PAGE LOADS

updateCartCount();
