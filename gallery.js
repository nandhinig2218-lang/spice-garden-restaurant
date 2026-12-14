
const galleryImages = document.querySelectorAll(".gallery-grid img");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");

const closeLightbox = document.getElementById("closeLightbox");
const prevImage = document.getElementById("prevImage");
const nextImage = document.getElementById("nextImage");

let currentImageIndex = 0;

function showImage(index) {
    currentImageIndex = (index + galleryImages.length) % galleryImages.length;

    const selectedImage = galleryImages[currentImageIndex];

    lightboxImage.src = selectedImage.src;
    lightboxImage.alt = selectedImage.alt;

    const caption = selectedImage
        .closest("figure")
        .querySelector("figcaption");

    lightboxCaption.textContent =
        caption.querySelector("h3").textContent;

    lightbox.hidden = false;
}

galleryImages.forEach((image, index) => {
    image.style.cursor = "pointer";

    image.addEventListener("click", function() {
        showImage(index);
    });
});

closeLightbox.addEventListener("click", function() {
    lightbox.hidden = true;
});

nextImage.addEventListener("click", function() {
    showImage(currentImageIndex + 1);
});

prevImage.addEventListener("click", function() {
    showImage(currentImageIndex - 1);
});

lightbox.addEventListener("click", function(event) {
    if (event.target === lightbox) {
        lightbox.hidden = true;
    }
});

document.addEventListener("keydown", function(event) {
    if (lightbox.hidden) return;

    if (event.key === "Escape") {
        lightbox.hidden = true;
    }

    if (event.key === "ArrowRight") {
        showImage(currentImageIndex + 1);
    }

    if (event.key === "ArrowLeft") {
        showImage(currentImageIndex - 1);
    }
});

const filterButtons = document.querySelectorAll(".gallery-filter");
const gallerySections = document.querySelectorAll("[data-gallery]");

filterButtons.forEach(button => {
    button.addEventListener("click", function() {

        const selectedFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        gallerySections.forEach(section => {

            if (
                selectedFilter === "all" ||
                section.dataset.gallery === selectedFilter
            ) {
                section.style.display = "";
            } else {
                section.style.display = "none";
            }

        });
    });
});
