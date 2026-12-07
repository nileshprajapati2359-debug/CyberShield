
// =====================================
// 1. SUSPICIOUS URL CHECKER
// =====================================

function checkURL() {

    const urlInput = document.getElementById("urlInput");
    const result = document.getElementById("urlResult");

    const url = urlInput.value.trim();

    if (url === "") {
        result.textContent = "Please enter a website URL.";
        return;
    }

    let warnings = [];

    // Check HTTPS
    if (!url.toLowerCase().startsWith("https://")) {
        warnings.push("Website does not use HTTPS.");
    }

    // Check for IP address pattern
    if (/https?:\/\/\d{1,3}(\.\d{1,3}){3}/i.test(url)) {
        warnings.push("URL contains an IP address.");
    }

    // Check for suspicious words
    const suspiciousWords = [
        "login",
        "verify",
        "free",
        "prize",
        "claim",
        "update"
    ];

    suspiciousWords.forEach(function(word) {
        if (url.toLowerCase().includes(word)) {
            warnings.push("Contains the word: " + word);
        }
    });

    if (warnings.length > 0) {
        result.innerHTML =
            "⚠️ Warning Patterns Found:<br>" +
            warnings.join("<br>");
    } else {
        result.textContent =
            "No basic warning patterns detected. This does NOT guarantee the website is safe.";
    }
}


// =====================================
// 2. PASSWORD STRENGTH CHECKER
// =====================================

function checkPassword() {

    const password = document.getElementById("passwordInput").value;
    const result = document.getElementById("passwordResult");

    if (password === "") {
        result.textContent = "Please enter a sample password.";
        return;
    }

    let score = 0;

    if (password.length >= 8) {
        score++;
    }

    if (/[A-Z]/.test(password)) {
        score++;
    }

    if (/[a-z]/.test(password)) {
        score++;
    }

    if (/[0-9]/.test(password)) {
        score++;
    }

    if (/[^A-Za-z0-9]/.test(password)) {
        score++;
    }

    if (score <= 2) {
        result.textContent = "🔴 Weak Password";
    }
    else if (score <= 4) {
        result.textContent = "🟡 Medium Password";
    }
    else {
        result.textContent = "🟢 Strong Password";
    }
}


// =====================================
// 3. CYBER AWARENESS QUIZ
// =====================================

function checkQuiz() {

    let score = 0;

    const questions = ["q1", "q2", "q3"];

    questions.forEach(function(question) {

        const selected = document.querySelector(
            'input[name="' + question + '"]:checked'
        );

        if (selected && selected.value === "correct") {
            score++;
        }

    });

    const result = document.getElementById("quizResult");

    result.textContent =
        "Your Score: " + score + " / 3";

    if (score === 3) {
        result.textContent += " 🎉 Excellent! All answers are correct.";
    }
    else {
        result.textContent += " Keep learning and try again!";
    }

}
