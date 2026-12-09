
// =====================================
// MEMBERSHIP FORM PROGRESS BAR
// =====================================

// Get all form elements
const form = document.getElementById("membershipForm");

const fields = form.querySelectorAll("input, select");

const progressBar = document.getElementById("progressBar");

const progressText = document.getElementById("progressText");

const successMessage = document.getElementById("successMessage");


// =====================================
// UPDATE PROGRESS BAR
// =====================================

function updateProgress() {

    // Count completed fields
    let completed = 0;

    fields.forEach(function(field) {

        if (field.value.trim() !== "" && field.checkValidity()) {
            completed++;
        }

    });

    // Calculate percentage
    let percentage = (completed / fields.length) * 100;

    // Update progress bar width
    progressBar.style.width = percentage + "%";

    // Display percentage inside bar
    progressBar.textContent = percentage + "%";

    // Display percentage text
    progressText.textContent = percentage + "% completed";

    // Display message when all fields are completed
    if (percentage === 100) {

        successMessage.textContent = "Ready to submit!";

    } else {

        successMessage.textContent = "";

    }

}


// =====================================
// LISTEN FOR INPUT CHANGES
// =====================================

fields.forEach(function(field) {

    // Update progress when user types or selects
    field.addEventListener("input", updateProgress);

    field.addEventListener("change", updateProgress);

});


// =====================================
// FORM SUBMISSION
// =====================================

form.addEventListener("submit", function(event) {

    // Prevent page from refreshing
    event.preventDefault();

    // Check form validity
    if (form.checkValidity()) {

        alert("Thank you! Your KampusFit membership registration is complete.");

        // Reset form after successful submission
        form.reset();

        // Reset progress bar
        updateProgress();

    }

});
