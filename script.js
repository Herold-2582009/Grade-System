"use strict";

// select all document elements
const form = document.getElementById("gradeForm");
const studentNameInput = document.getElementById("studentName");
const NIMInput = document.getElementById("NIM");
const task1Input = document.getElementById("task1");
const task2Input = document.getElementById("task2");
const task3Input = document.getElementById("task3");
const report = document.getElementById("report");
const feedback = document.getElementById("feedback");
const historyList = document.getElementById("history");

// calculate average
function calculateAverage(score1, score2, score3) {
    return (score1 + score2 + score3) / 3;
}

// UNAI grade conversion (Pedoman Akademik UNAI 2023-2028, Sec. 8.1.5)
// The average is rounded to the nearest whole number first.
function convertGrade(average) {
    const score = Math.round(average);

    if (score >= 96) return { letter: "A",  point: 4.00 };
    if (score >= 90) return { letter: "A-", point: 3.67 };
    if (score >= 86) return { letter: "B+", point: 3.33 };
    if (score >= 80) return { letter: "B",  point: 3.00 };
    if (score >= 76) return { letter: "B-", point: 2.67 };
    if (score >= 70) return { letter: "C+", point: 2.33 };
    if (score >= 65) return { letter: "C",  point: 2.00 };
    if (score >= 60) return { letter: "C-", point: 1.67 };
    if (score >= 55) return { letter: "D+", point: 1.33 };
    if (score >= 50) return { letter: "D",  point: 1.00 };
    return { letter: "F", point: 0.00 };
}

// validate a score field
function isValidScore(rawValue) {
    if (rawValue.trim() === "") {
        return false;
    }
    const score = Number(rawValue);
    return Number.isFinite(score) && score >= 0 && score <= 100;
}

// main event: calculate
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const studentName = studentNameInput.value.trim();
    const NIM = NIMInput.value.trim();
    const raw1 = task1Input.value;
    const raw2 = task2Input.value;
    const raw3 = task3Input.value;

    if (
        studentName === "" ||
        NIM === "" ||
        !isValidScore(raw1) ||
        !isValidScore(raw2) ||
        !isValidScore(raw3)
    ) {
        feedback.textContent = "Please enter valid information (scores must be 0-100)";
        feedback.classList.remove("success");
        feedback.classList.add("error");
        report.classList.add("hidden");
        return;
    }

    const average = calculateAverage(Number(raw1), Number(raw2), Number(raw3));
    const result = convertGrade(average);

    document.getElementById("resultName").textContent = "Name : " + studentName;
    document.getElementById("resultNIM").textContent = "NIM : " + NIM;
    document.getElementById("resultAverage").textContent = "Average : " + average.toFixed(2);
    document.getElementById("resultGrade").textContent = "Letter Grade : " + result.letter;
    document.getElementById("resultPoint").textContent = "Grade Point : " + result.point.toFixed(2);

    report.classList.remove("hidden");

    feedback.textContent = "Calculation Completed!";
    feedback.classList.remove("error");
    feedback.classList.add("success");

    // add to history (newest on top)
    const item = document.createElement("li");
    item.textContent = `${studentName} (${NIM}) - Average: ${average.toFixed(2)} - Grade: ${result.letter} - Grade Point: ${result.point.toFixed(2)}`;
    historyList.prepend(item);
});

// reset: clear result and feedback (history stays)
form.addEventListener("reset", function () {
    report.classList.add("hidden");
    feedback.textContent = "";
    feedback.classList.remove("success", "error");
});