
const form = document.getElementById("contact-form");
const submitButton = document.getElementById("contact-submit");
const statusMessage = document.getElementById("contact-status");

// Update the visible submission status.
function showStatus(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = type;
}

form.addEventListener("submit", async function (event) {
    // Prevent the browser from navigating away from the page.
    event.preventDefault();

    // Reject required text fields containing only whitespace.
    if (!form.elements.name.value.trim() ||
        !form.elements.message.value.trim()) {
        showStatus(
            "Please enter your name and a message.",
            "error"
        );
        return;
    }

    // Prevent duplicate submissions while a request is processing.
    if (submitButton.disabled) {
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    showStatus("Submitting your request...", "pending");

    try {
        // Collect the information entered into the form.
        const formData = new FormData(form);

        // Send the form data to Formspree.
        const response = await fetch(form.action, {
            method: "POST",
            body: formData,
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {
            showStatus(
                "Your contact request has been received. Thank you for reaching out!",
                "success"
            );

            // Clear the form only after a successful submission.
            form.reset();

        } else if (response.status === 429) {
            showStatus(
                "Too many requests. Please try again later.",
                "error"
            );

        } else {
            showStatus(
                "Your request could not be submitted. Please try again later.",
                "error"
            );
        }

    } catch (error) {
        // Handle network or connection failures.
        showStatus(
            "Unable to connect to the contact service. Please check your connection and try again.",
            "error"
        );

    } finally {
        // Restore the button regardless of the outcome.
        submitButton.disabled = false;
        submitButton.textContent = "Send contact request";
    }
});
