const questions = [
  {
    question: "Which language runs in a web browser?",
    answers: ["Java", "C", "Python", "JavaScript"],
    correct: "JavaScript",
  },
  {
    question: "What does CSS stand for?",
    answers: [
      "Central Style Sheets",
      "Cascading Style Sheets",
      "Cascading Simple Sheets",
      "Computer Style Sheets",
    ],
    correct: "Cascading Style Sheets",
  },
  {
    question: "What does HTML stand for?",
    answers: [
      "Hypertext Markup Language",
      "Hyperlinks and Text Markup Language",
      "Home Tool Markup Language",
      "Hyper Transfer Text Machine Language",
    ],
    correct: "Hypertext Markup Language",
  },
  {
    question: "What year was JavaScript launched?",
    answers: ["1996", "1995", "1994", "None of the above"],
    correct: "1995",
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    answers: ["//", "#", "/* */", "<!-- -->"],
    correct: "//",
  },
  {
    question: "Which HTML tag is used to link an external CSS file?",
    answers: ["<style>", "<css>", "<link>", "<script>"],
    correct: "<link>",
  },
  {
    question: "How do you declare a variable in JavaScript?",
    answers: ["let", "variable", "v", "const var"],
    correct: "let",
  },
  {
    question: "How do you write 'Hello World' in an alert box?",
    answers: [
      "msg('Hello World')",
      "alert('Hello World')",
      "alertBox('Hello World')",
      "msgBox('Hello World')",
    ],
    correct: "alert('Hello World')",
  },
  {
    question: "Which operator is used to assign a value to a variable?",
    answers: ["=", "==", "===", ":"],
    correct: "=",
  },
  {
    question: "Which event occurs when a user clicks on an element?",
    answers: ["onmouseclick", "onclick", "onmouseover", "onchange"],
    correct: "onclick",
  },
];

let currentQuestionIndex = 0;
let score = 0;

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const submitButton = document.getElementById("submit-btn");
const resultContainer = document.getElementById("result-container");
const resultText = document.getElementById("result-text");
const reloadButton = document.getElementById("reload-btn");
const questionContainer = document.getElementById("question-container");

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  resultContainer.classList.add("hidden");
  questionContainer.classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;
  answerButtons.innerHTML = "";

  const shuffledAnswers = [...currentQuestion.answers].sort(
    () => Math.random() - 0.5
  );

  shuffledAnswers.forEach((answer) => {
    const li = document.createElement("li");
    const label = document.createElement("label");
    const input = document.createElement("input");

    input.type = "radio";
    input.name = "answer";
    input.value = answer;

    label.appendChild(input);
    label.appendChild(document.createTextNode(answer));
    li.appendChild(label);
    answerButtons.appendChild(li);
  });
}

submitButton.addEventListener("click", () => {
  const selected = document.querySelector("input[name='answer']:checked");
  if (!selected) {
    alert("Please select an answer before submitting!");
    return;
  }

  const answer = selected.value;
  if (answer === questions[currentQuestionIndex].correct) {
    score++;
  }

  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  questionContainer.classList.add("hidden");
  resultContainer.classList.remove("hidden");
  resultText.textContent = `You answered ${score}/${questions.length} questions correctly`;
}

reloadButton.addEventListener("click", () => {
  startQuiz();
});

startQuiz();