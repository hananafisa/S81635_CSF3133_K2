/*
ERRORS IN THE ORIGINAL CODE (based on the supplied lab sheet):
1. grade.html, Line 9: onsubmit did not use return, so the form could reload.
2. grade.html, Line 17: called showtable(), but the JavaScript function is showTable().
3. grade.html: style.css was not linked.
4. grade.js, Line 5: used = instead of === for comparing the name.
5. grade.js, Line 9: isNan was written with the wrong capital letters; correct is isNaN.
6. grade.js, Line 14: used &&; the correct range check uses ||.
7. grade.js, Line 28: getElementByID was written with the wrong capitalisation; correct is getElementById.
8. grade.js, Line 30: used colour; JavaScript CSS property is color.
9. grade.js, Line 38: loop started at 1, so grade A was skipped. Start at 0.
10. grade.js, Line 42: used innerHtml; correct spelling is innerHTML.
11. grade.js, Line 42: the table HTML needs a heading row to show the column names.
*/

// Check the name and mark, then display the grade
function checkMark() {
    let name = document.forms["gradeForm"]["name"].value;
    let mark = document.forms["gradeForm"]["mark"].value;

    // Check if the name is empty
    if (name.trim() === "") {
        alert("Name must be filled out.");
        return false;
    }

    // Check if the mark is empty
    if (mark.trim() === "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    // Check if the mark is not a number
    if (isNaN(mark)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    mark = Number(mark);

    // Check whether the mark is between 0 and 100
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    // Decide the grade
    let grade;

    if (mark >= 80) {
        grade = "A";
    } else if (mark >= 65) {
        grade = "B";
    } else if (mark >= 50) {
        grade = "C";
    } else {
        grade = "F";
    }

    // Display the student's result
    document.getElementById("result").innerHTML =
        name + " got grade " + grade;

    // Change the result colour based on the grade
    if (grade === "A" || grade === "B") {
        document.getElementById("result").style.color = "green";
    } else if (grade === "C") {
        document.getElementById("result").style.color = "orange";
    } else {
        document.getElementById("result").style.color = "red";
    }

    // Display the date and time when the grade was checked
    document.getElementById("checkDate").innerHTML =
        "Checked on: " + new Date();

    // Return false to stop the form from refreshing the page
    return false;
}

// Show a random whole-number mark from 0 to 100
function randomMark() {
    let randomNumber = Math.floor(Math.random() * 101);
    document.getElementById("mark").value = randomNumber;
}

// Display all grades and their mark ranges
function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    let tableHTML = "<table>";
    tableHTML += "<tr><th>Grade</th><th>Mark range</th></tr>";

    // Loop through all four grades
    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td>" + grades[i] +
            "</td><td>" + ranges[i] + "</td></tr>";
    }

    tableHTML += "</table>";
    document.getElementById("tableContainer").innerHTML = tableHTML;
}
