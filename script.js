// =====================================
// 1. AUTOMATIC IMAGE SLIDESHOW
// =====================================

// Get all slideshow elements
let slideIndex = 0;

const slides = document.getElementsByClassName("slide");
const dots = document.getElementsByClassName("dot");

// Function to display slideshow
function showSlides() {

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Remove active class from all dots
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove("active");
    }

    // Move to the next slide
    slideIndex++;

    // Return to the first slide when reaching the end
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display current slide
    slides[slideIndex - 1].style.display = "block";

    // Highlight current dot
    dots[slideIndex - 1].classList.add("active");

    // Repeat slideshow every 3 seconds
    setTimeout(showSlides, 3000);
}

// Start slideshow
if (slides.length > 0) {
    showSlides();
}


// =====================================
// 2. SLIDESHOW DOT NAVIGATION
// =====================================

// Allow users to select a slide by clicking its dot
for (let i = 0; i < dots.length; i++) {

    dots[i].addEventListener("click", function () {

        slideIndex = i;

        // Hide all slides
        for (let j = 0; j < slides.length; j++) {
            slides[j].style.display = "none";
        }

        // Remove active class from all dots
        for (let j = 0; j < dots.length; j++) {
            dots[j].classList.remove("active");
        }

        // Show selected slide
        slides[i].style.display = "block";

        // Highlight selected dot
        dots[i].classList.add("active");

    });

}


// =====================================
// 3. VOLUNTEER PROGRESS BAR
// =====================================

// Set initial progress value
let progress = 0;

// Get HTML elements
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const progressBar = document.getElementById("bar");
const progressMessage = document.getElementById("progress-message");

// Function to update progress bar
function updateProgress() {

    // Update progress bar width
    progressBar.style.width = progress + "%";

    // Display percentage
    progressBar.textContent = progress + "%";

}


// Increase progress when Join button is clicked
joinButton.addEventListener("click", function () {

    // Increase progress by 10%
    if (progress < 100) {

        progress += 10;

        if (progress > 100) {
            progress = 100;
        }

        updateProgress();

    }

    // Check whether registration is full
    if (progress === 100) {

        progressMessage.textContent = "Registration full!";

        // Disable Join button
        joinButton.disabled = true;

    }

});


// Reset progress bar
resetButton.addEventListener("click", function () {

    progress = 0;

    // Update progress display
    updateProgress();

    // Restore registration message
    progressMessage.textContent = "Registration is now open!";

    // Enable Join button again
    joinButton.disabled = false;

});


// =====================================
// 4. FAQ COLLAPSIBLE SECTION
// =====================================

// Select all FAQ buttons
const collapsibles = document.querySelectorAll(".collapsible");

// Select all FAQ content panels
const contents = document.querySelectorAll(".content");

// Add click event to each FAQ button
collapsibles.forEach(function (button, index) {

    button.addEventListener("click", function () {

        // Get the corresponding answer
        const panel = contents[index];

        // Check whether the answer is already open
        const isOpen = panel.style.display === "block";

        // Open or close only the selected answer
        if (isOpen) {

            panel.style.display = "none";

            button.querySelector("span").textContent = "+";

        } else {

            panel.style.display = "block";

            button.querySelector("span").textContent = "−";

        }

    });

});


// =====================================
// 5. SMOOTH SCROLLING
// =====================================

// Select all navigation links
const navigationLinks = document.querySelectorAll(".side-nav a");

// Add smooth scrolling to navigation links
navigationLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// =====================================
// 6. WELCOME MESSAGE
// =====================================

console.log("EcoKampus Volunteer Day is ready!");