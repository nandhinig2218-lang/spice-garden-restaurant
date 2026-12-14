
const reservationForm = document.getElementById("reservationForm");

reservationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const guests = document.getElementById("guests").value;
    const seating = document.getElementById("seating").value;

    const occasionInput = document.querySelector(
        'input[name="occasion"]:checked'
    );

    const occasion = occasionInput
        ? occasionInput.value
        : "Not specified";

    alert(
        "🎉 RESERVATION REQUEST RECEIVED!\n\n" +
        "Thank you, " + name + "!\n\n" +
        "Email: " + email + "\n" +
        "Phone: " + phone + "\n" +
        "Date: " + date + "\n" +
        "Time: " + time + "\n" +
        "Guests: " + guests + "\n" +
        "Seating: " + seating + "\n" +
        "Occasion: " + occasion + "\n\n" +
        "Thank you for choosing Spice Garden!"
    );

    reservationForm.reset();
});
