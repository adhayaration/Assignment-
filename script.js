const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    // Stop the form from submitting immediately
    event.preventDefault();

    // Get the values entered by the user
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    let error = document.getElementById("errorMessage");
    let success = document.getElementById("successMessage");

    // Clear previous messages
    error.textContent = "";
    success.textContent = "";

    // Check whether any required field is empty
    if (name === "" || email === "" ||
        subject === "" || message === "") {

        error.textContent = "Please fill in all fields before sending!";

        return;
    }

    // Check whether email address is valid
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        error.textContent = "Please enter a valid email address!";
        return;
    }

    // If all fields are completed
    success.textContent = "Your message has been submitted successfully!";

    // Clear the form
    form.reset();

});