var quizData = [
  {
    question: "1. What is the capital of France?",
    options: ["Paris", "London", "Berlin", "Rome"],
    answer: "Paris"
  },
  {
    question: "2. Which is the largest planet in our solar system?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: "Jupiter"
  },
  {
    question: "3. Who wrote 'Hamlet'?",
    options: ["Charles Dickens", "William Shakespeare", "Leo Tolstoy", "Mark Twain"],
    answer: "William Shakespeare"
  },
  {
    question: "4. Which element has the chemical symbol O?",
    options: ["Oxygen", "Gold", "Iron", "Helium"],
    answer: "Oxygen"
  },
  {
    question: "5. What is 5 + 3?",
    options: ["5", "8", "10", "15"],
    answer: "8"
  },
  {
    question: "6. Which ocean is the largest?",
    options: ["Atlantic", "Pacific", "Indian", "Arctic"],
    answer: "Pacific"
  },
  {
    question: "7. Who painted the Mona Lisa?",
    options: ["Vincent Van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Claude Monet"],
    answer: "Leonardo da Vinci"
  },
  {
    question: "8. What is the boiling point of water (in °C)?",
    options: ["50", "75", "100", "120"],
    answer: "100"
  },
  {
    question: "9. Which language is primarily spoken in Brazil?",
    options: ["Spanish", "Portuguese", "French", "English"],
    answer: "Portuguese"
  },
  {
    question: "10. What is the square root of 64?",
    options: ["6", "7", "8", "9"],
    answer: "8"
  }
];

// Display questions
var quizForm = document.getElementById("quizForm");

for (var i = 0; i < quizData.length; i++) {
  var qDiv = document.createElement("div");
  qDiv.className = "question";

  var qTitle = document.createElement("h3");
  qTitle.textContent = quizData[i].question;
  qDiv.appendChild(qTitle);

  var optDiv = document.createElement("div");
  optDiv.className = "options";

  for (var j = 0; j < quizData[i].options.length; j++) {
    var label = document.createElement("label");

    var radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "q" + i;
    radio.value = quizData[i].options[j];

    label.appendChild(radio);
    label.appendChild(document.createTextNode(quizData[i].options[j]));

    optDiv.appendChild(label);
  }
  qDiv.appendChild(optDiv);
  quizForm.appendChild(qDiv);
}

// Submit Quiz
function submitQuiz() {
  var score = 0;

  for (var i = 0; i < quizData.length; i++) {
    var radios = document.getElementsByName("q" + i);
    for (var j = 0; j < radios.length; j++) {
      if (radios[j].checked) {
        if (radios[j].value === quizData[i].answer) {
          score++;
        }
      }
    }
  }

  var percentage = (score / quizData.length) * 100;
  var resultDiv = document.getElementById("result");

  if (percentage >= 50) {
    resultDiv.innerHTML = " You Passed! <br> Score: " + score + "/" + quizData.length + " (" + percentage + "%)";
    resultDiv.className = "result pass";
  } else {
    resultDiv.innerHTML = " You Failed! <br> Score: " + score + "/" + quizData.length + " (" + percentage + "%)";
    resultDiv.className = "result fail";
  }
}
