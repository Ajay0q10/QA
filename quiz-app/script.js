let questions = [];
let currentIndex = 0;
let score = 0;

// Fetch questions from the API
async function loadQuestions() {
  const response = await fetch("https://opentdb.com/api.php?amount=10&category=21&difficulty=easy");
  const data = await response.json();
  questions = data.results;
  showQuestion();
}

// Display one question and options
function showQuestion() {
  const questionData = questions[currentIndex];
  const questionText = decodeHTML(questionData.question);
  const correct = decodeHTML(questionData.correct_answer);
  const options = [...questionData.incorrect_answers.map(decodeHTML), correct];// we used spread operator to get correct ans and aside wrong one

  // Shuffle options
  // options.sort(() => Math.random() - 0.5);

  document.getElementById("questions").innerHTML = questionText;

  const answerBox = document.getElementById("answer");
  answerBox.innerHTML = "";

  options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => selectAnswer(option, correct);
    answerBox.appendChild(btn);
  });

  document.getElementById("nextbtn").style.display = "none";
}

// Decode HTML characters (like &quot;)
function decodeHTML(html) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

// When user selects an answer
function selectAnswer(selected, correct) {
  if (selected === correct) {
    alert("✅ Correct!");
    score++;
  } else {
    alert(`❌ Wrong! Correct answer is: ${correct}`);
  }
  document.getElementById("nextbtn").style.display = "inline-block";
}

// Load next question
function nextquestion() {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    document.getElementById("questions").textContent = "🎉 Quiz Completed!";
    document.getElementById("answer").innerHTML = `Your Score: ${score}/${questions.length}`;
    document.getElementById("nextbtn").style.display = "none";
  }
}

// Start the quiz
loadQuestions();
