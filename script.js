
// 1. Automatic Slideshow

let images = [
    {
        src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900",
        text: "Beautiful Mountain"
    },
    {
        src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900",
        text: "Beautiful Beach"
    },
    {
        src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900",
        text: "Green Forest"
    }
];

let index = 0;

function slideshow() {
    index++;

    if (index >= images.length) {
        index = 0;
    }

    document.getElementById("slide").src = images[index].src;
    document.getElementById("caption").innerHTML = images[index].text;
}

setInterval(slideshow, 3000);


// 2. Login Form

document.getElementById("loginForm").onsubmit = function(event) {
    event.preventDefault();

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "student" && pass === "12345") {
        document.getElementById("message").innerHTML =
            "Login Successful!";
    } else {
        document.getElementById("message").innerHTML =
            "Wrong Username or Password!";
    }
};


// 3. Collapsible FAQ

let questions = document.querySelectorAll(".question");

questions.forEach(function(button) {
    button.onclick = function() {
        let answer = this.nextElementSibling;

        if (answer.style.display === "block") {
            answer.style.display = "none";
        } else {
            answer.style.display = "block";
        }
    };
});
