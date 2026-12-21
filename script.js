const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const destination = document.getElementById("destination").value;
    const date = document.getElementById("date").value;
    const people = document.getElementById("people").value;

    const message = document.getElementById("message");

    message.textContent =
        "Thank you " + name +
        "! Your travel request to " + destination +
        " for " + people + " traveler(s) has been received.";

    console.log("Karthik Travels Booking");
    console.log("Name: " + name);
    console.log("Email: " + email);
    console.log("Phone: " + phone);
    console.log("Destination: " + destination);
    console.log("Date: " + date);
    console.log("Travelers: " + people);

    bookingForm.reset();

});

console.log("Welcome to Karthik Travels!");
