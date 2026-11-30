// Error 1 (grade.html, Line 9): onsubmit="checkMark()" should be onsubmit="return checkMark()", otherwise the form still submits and the page reloads.
// Error 2 (grade.html, Line 17): showtable() should be showTable() (JavaScript is case sensitive).
// Error 3 (grade.html, Line 19): script src="grades.js" should be "grade.js", the file name is wrong.
// Error 4 (grade.js, Line 5): if (name = "") uses = instead of ==.
// Error 5 (grade.js, Line 9): isNan should be isNaN.
// Error 6 (grade.js, Line 14): mark < 0 && mark > 100 can never be true, should be ||.
// Error 7 (grade.js, Line 28): getElementByID should be getElementById.
// Error 8 (grade.js, Line 30): style.colour should be style.color.
// Error 9 (grade.js, Line 31): return true makes the form submit and the result disappears, should be return false.
// Error 10 (grade.js, Line 38): loop starts at i = 1 so grade A is skipped, should start at i = 0.
// Error 11 (grade.js, Line 42): innerHtml should be innerHTML.

function checkMark() {
    let name = document.forms["gradeForm"]["name"].value;
    let mark = document.forms["gradeForm"]["mark"].value;

    // empty name
    if (name == "") {
        alert("Name must be filled out.");
        return false;
    }

    // new: empty mark
    if (mark == "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    // not a number
    if (isNaN(mark)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    mark = parseInt(mark);

    // out of range
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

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

    let result = document.getElementById("result");
    result.innerHTML = name + " got grade " + grade;

    // new: colour depends on grade
    if (grade == "A" || grade == "B") {
        result.style.color = "green";
    } else if (grade == "C") {
        result.style.color = "orange";
    } else {
        result.style.color = "red";
    }

    // new: show date and time
    document.getElementById("checkedOn").innerHTML = "Checked on: " + new Date();

    return false;
}

// new: put a random mark 0 to 100 in the mark box
function randomMark() {
    document.getElementById("mark").value = Math.floor(Math.random() * 101);
}

function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];
    let tableHTML = "<table>";
    tableHTML += "<tr><th>Grade</th><th>Mark range</th></tr>";
    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
    }
    tableHTML += "</table>";
    document.getElementById("tableContainer").innerHTML = tableHTML;
}