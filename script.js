
const registrationForm = document.getElementById("registrationForm");
const formMessage = document.getElementById("formMessage");

registrationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const selectedActivities = document.querySelectorAll(
        'input[name="activities"]:checked'
    );

    if (selectedActivities.length === 0) {
        formMessage.textContent =
            "Please select at least one activity.";
        formMessage.style.color = "#b91c1c";
        return;
    }

    formMessage.textContent =
        "Registration submitted successfully! Thank you for registering.";

    formMessage.style.color = "#166534";

    registrationForm.reset();
});

