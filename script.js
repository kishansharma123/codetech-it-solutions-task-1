let time = 15;
let timerInterval = null;
const timeEl = document.getElementById("time");

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyperlinks and Text Markup Language",
      "Home Tool Markup Language",
      "HyperText Markup Language",
      "HyperText Making Language"
    ],
    correctIndex: 2
  },
  {
    question: "Which tag is used to create a hyperlink in HTML?",
    options: ["<link>", "<a>", "<href>", "<hyper>"],
    correctIndex: 1
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Colorful Style Sheets"
    ],
    correctIndex: 2
  }
];

let current = 0;
let score = 0;

const totalEl = document.getElementById("total");
const currentEl = document.getElementById("current");
const progressBar = document.getElementById("progress-bar");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result");
const quizBox = document.getElementById("quiz-box");
const scoreEl = document.getElementById("score");
const maxEl = document.getElementById("max");
const highScoreEl = document.getElementById("high-score");
const maxHighEl = document.getElementById("max-high");
const resetBtn = document.getElementById("reset-highscore-btn");
const retryBtn = document.getElementById("retry-btn");

totalEl.textContent = questions.length;
maxEl.textContent = questions.length;

function loadQuestion() {
  const q = questions[current];
  currentEl.textContent = current + 1;
  const progressPercent = ((current + 1) / questions.length) * 100;
progressBar.style.width = `${progressPercent}%`;

  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  feedbackEl.classList.add("hidden");
  nextBtn.disabled = true;

  q.options.forEach((opt, idx) => {
    const div = document.createElement("div");
    div.className = "option";
    div.textContent = opt;
    div.addEventListener("click", () => handleAnswer(idx, div));
    optionsEl.appendChild(div);
  });
  resetTimer();
  startTimer();
}

function resetTimer() {
  clearInterval(timerInterval);
  time = 15;
  timeEl.textContent = time;
}

function startTimer() {
  timerInterval = setInterval(() => {
    time--;
    timeEl.textContent = time;

    if (time === 0) {
      clearInterval(timerInterval);
      autoFail(); // When time runs out
    }
  }, 1000);
}


function handleAnswer(selectedIdx, optionDiv) {
  const q = questions[current];
  // disable further clicks
  document.querySelectorAll(".option").forEach(o => {
    o.classList.add("disabled");
  });

  if (selectedIdx === q.correctIndex) {
    clearInterval(timerInterval);
    optionDiv.classList.add("correct");
    feedbackEl.textContent = "Correct 🎉";
    score++;
  } else {
    optionDiv.classList.add("wrong");
    feedbackEl.textContent = `Wrong. Correct answer: "${q.options[q.correctIndex]}"`;
    // mark correct one
    const correctDiv = [...document.querySelectorAll(".option")][q.correctIndex];
    if (correctDiv) correctDiv.classList.add("correct");
  }

  feedbackEl.classList.remove("hidden");
  nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
  current++;
  if (current >= questions.length) {
    showResult();
  } else {
    loadQuestion();
  }
});

function showResult() {
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
  scoreEl.textContent = score;

  // Check for previous high score
  const prevHighScore = localStorage.getItem("highScore");

  // If no score stored or new score is higher, update it
  if (!prevHighScore || score > parseInt(prevHighScore)) {
    localStorage.setItem("highScore", score);
  }

  // Update result display
  highScoreEl.textContent = localStorage.getItem("highScore") || 0;
  maxHighEl.textContent = questions.length;
}


retryBtn.addEventListener("click", () => {
  current = 0;
  score = 0;
  resultBox.classList.add("hidden");
  quizBox.classList.remove("hidden");
  loadQuestion();
  resetTimer();
  progressBar.style.width = `0%`;
});

window.addEventListener("load", () => {
  loadQuestion();
});

const themeToggle = document.getElementById("theme-toggle");

// Load theme from localStorage
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️ Light Mode";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

resetBtn.addEventListener("click", () => {
  localStorage.removeItem("highScore");
  highScoreEl.textContent = "0";
});

function autoFail() {
  const q = questions[current];

  // Disable all options
  document.querySelectorAll(".option").forEach(o => {
    o.classList.add("disabled");
  });

  // Highlight correct answer only
  const correctDiv = [...document.querySelectorAll(".option")][q.correctIndex];
  if (correctDiv) correctDiv.classList.add("correct");

  feedbackEl.textContent = `⏱ Time's up! Correct answer: "${q.options[q.correctIndex]}"`;
  feedbackEl.classList.remove("hidden");

  nextBtn.disabled = false;
}
