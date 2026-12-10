
// Contact Form Submission
document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    // Get input values
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    // Display success message
    alert("Thank you, " + name + "! Your message has been received.");

    // Clear form
    document.getElementById("contactForm").reset();

});
