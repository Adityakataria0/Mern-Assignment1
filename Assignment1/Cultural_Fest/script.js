
const form = document.getElementById("registrationForm");

const message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const selectedEvent = document.getElementById("event").value;

    const selectedYear = document.querySelector(
        'input[name="year"]:checked'
    );

    if (
        name === "" ||
        email === "" ||
        phone === "" ||
        selectedEvent === "" ||
        selectedYear === null
    ) {
        message.textContent = "Please fill in all the fields!";
        message.className = "error";
    }

    else {
        message.textContent = "Registration successful for " + name;
        message.className = "success";

        form.reset();
    }

});
