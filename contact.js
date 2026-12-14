
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || subject === "" || message === "") {
        alert("Please fill in all required fields.");
        return;
    }

    if (phone !== "" && !/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    alert(
        "🎉 MESSAGE SUBMITTED SUCCESSFULLY!\n\n" +
        "Thank you, " + name + "!\n\n" +
        "Email: " + email + "\n" +
        "Phone: " + (phone || "Not provided") + "\n" +
        "Subject: " + subject + "\n\n" +
        "Thank you for contacting Spice Garden!"
    );

    contactForm.reset();
});
