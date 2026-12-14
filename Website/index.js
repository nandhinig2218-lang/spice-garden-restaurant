
const offerButtons = document.querySelectorAll(".offer-btn");

const offerPopup = document.getElementById("offerPopup");
const offerTitle = document.getElementById("offerTitle");
const offerDiscount = document.getElementById("offerDiscount");
const offerDescription = document.getElementById("offerDescription");
const offerDetails = document.getElementById("offerDetails");
const offerValidity = document.getElementById("offerValidity");

const closeOffer = document.getElementById("closeOffer");
const claimOffer = document.getElementById("claimOffer");

const offers = {
    family: {
        title: "Family Feast ❤️",
        discount: "15% OFF",
        description: "Enjoy a delicious family meal with your loved ones!",
        details: "Get 15% discount on family food orders above ₹499. Maximum discount ₹150.",
        validity: "Valid for dine-in orders."
    },

    weekend: {
        title: "Weekend Special 🎉",
        discount: "20% OFF",
        description: "Make your weekends extra special with delicious food!",
        details: "Get 20% discount on selected dishes. Maximum discount ₹100.",
        validity: "Valid on Saturday and Sunday."
    },

    dessert: {
        title: "Sweet Treats 🍰",
        discount: "BUY 1 GET 1",
        description: "Double the sweetness and enjoy your favourite desserts!",
        details: "Buy one selected dessert and get another selected dessert free.",
        validity: "Valid on selected desserts only."
    }
};

offerButtons.forEach(button => {
    button.addEventListener("click", function() {

        const selectedOffer = button.dataset.offer;
        const offer = offers[selectedOffer];

        if (!offer) return;

        offerTitle.textContent = offer.title;
        offerDiscount.textContent = offer.discount;
        offerDescription.textContent = offer.description;
        offerDetails.textContent = offer.details;
        offerValidity.textContent = offer.validity;

        offerPopup.hidden = false;
    });
});

function closeOfferPopup() {
    offerPopup.hidden = true;
}

closeOffer.addEventListener("click", closeOfferPopup);
claimOffer.addEventListener("click", closeOfferPopup);

offerPopup.addEventListener("click", function(event) {
    if (event.target === offerPopup) {
        closeOfferPopup();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeOfferPopup();
    }
});
