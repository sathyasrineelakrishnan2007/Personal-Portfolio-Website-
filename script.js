
const contactForm = document.getElementById("contactForm");
const statusMessage = document.getElementById("status");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        statusMessage.textContent = "Please fill all fields.";
        return;
    }

    statusMessage.textContent =
        "Thank you, " + name + "! Your message has been received.";

    contactForm.reset();
});
