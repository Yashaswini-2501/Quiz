
const questionBank = {

    // LOGICAL THINKING QUESTIONS
    logic: [

        {
            question: "A person has 8 balls. One is heavier. What is the minimum number of balance-scale weighings needed to guarantee finding it?",
            options: ["1", "2", "3", "4"],
            answer: "2",
            hint: "Divide the balls into three groups as evenly as possible."
        },

        {
            question: "Find the next number: 2, 6, 12, 20, 30, ?",
            options: ["36", "40", "42", "44"],
            answer: "42",
            hint: "Look at the differences between consecutive numbers."
        },

        {
            question: "Five machines make five products in five minutes. How long will 100 identical machines take to make 100 products?",
            options: ["5 minutes", "20 minutes", "100 minutes", "500 minutes"],
            answer: "5 minutes",
            hint: "Think about how many products one machine makes in five minutes."
        },

        {
            question: "There are three switches outside a closed room and three bulbs inside. Each switch controls one bulb. You can enter the room only once. How can you identify all three switches?",
            options: [
                "Turn all switches on and enter",
                "Use bulb warmth and light to identify them",
                "Turn one switch on and immediately enter",
                "Turn all switches off and enter"
            ],
            answer: "Use bulb warmth and light to identify them",
            hint: "A bulb can provide information even when it is no longer glowing."
        },

        {
            question: "Two fathers and two sons go fishing. Each catches one fish, but they catch only three fish in total. How is this possible?",
            options: [
                "One fish was shared",
                "There are three people: grandfather, father and son",
                "One person caught two fish",
                "One fish was already caught"
            ],
            answer: "There are three people: grandfather, father and son",
            hint: "One person can belong to both the father group and the son group."
        },

        {
            question: "A clock takes 5 seconds to strike 6 times. How long will it take to strike 12 times at the same speed?",
            options: ["10 seconds", "11 seconds", "12 seconds", "15 seconds"],
            answer: "11 seconds",
            hint: "Count the gaps between strikes, not the strikes themselves."
        },

        {
            question: "A farmer has 17 sheep. All but 9 run away. How many sheep remain?",
            options: ["8", "9", "17", "26"],
            answer: "9",
            hint: "Pay attention to the phrase 'all but 9'."
        },

        {
            question: "A train travels 60 km in one hour. How far will it travel in 2.5 hours at the same speed?",
            options: ["120 km", "130 km", "150 km", "180 km"],
            answer: "150 km",
            hint: "Calculate the distance covered in one hour and multiply by the time."
        }
    ],

    // PROGRAMMING QUESTIONS - PYTHON
    programming: [

        {
            question: "What is the output? x = [1, 2, 3]; y = x; y.append(4); print(x)",
            options: [
                "[1, 2, 3]",
                "[1, 2, 3, 4]",
                "[4]",
                "Error"
            ],
            answer: "[1, 2, 3, 4]",
            hint: "Both variables refer to the same list object."
        },

        {
            question: "What is the output? print(list(range(2, 10, 3)))",
            options: [
                "[2, 5, 8]",
                "[2, 5, 8, 10]",
                "[2, 3, 4, 5]",
                "[3, 6, 9]"
            ],
            answer: "[2, 5, 8]",
            hint: "The third argument is the step size, and the stop value is excluded."
        },

        {
            question: "What is the output? print(10 // 3, 10 % 3)",
            options: [
                "3 1",
                "3.33 1",
                "3 0",
                "4 1"
            ],
            answer: "3 1",
            hint: "One operator gives the whole-number quotient; the other gives the remainder."
        },

        {
            question: "What is the output? numbers = [1, 2, 3, 4]; print([n*n for n in numbers if n % 2 == 0])",
            options: [
                "[1, 9]",
                "[4, 16]",
                "[2, 4]",
                "[1, 4, 9, 16]"
            ],
            answer: "[4, 16]",
            hint: "First select only even numbers, then square each selected number."
        },

        {
            question: "What is the output? x = 10; def change(): x = 20; change(); print(x)",
            options: [
                "10",
                "20",
                "None",
                "Error"
            ],
            answer: "10",
            hint: "The x inside the function is a local variable."
        },

        {
            question: "What is the output? data = {'a': 1, 'b': 2}; data['a'] = 5; print(len(data))",
            options: [
                "1",
                "2",
                "3",
                "5"
            ],
            answer: "2",
            hint: "Updating an existing dictionary key does not create another key."
        },

        {
            question: "What is the output? print(bool('False'), bool(''))",
            options: [
                "False False",
                "True False",
                "False True",
                "True True"
            ],
            answer: "True False",
            hint: "A non-empty string is truthy, regardless of the word it contains."
        },

        {
            question: "What is the output? a = [1, 2, 3]; print(a[::-1])",
            options: [
                "[1, 2, 3]",
                "[3, 2, 1]",
                "[2, 1, 3]",
                "Error"
            ],
            answer: "[3, 2, 1]",
            hint: "A negative step in slicing traverses the list backwards."
        }
    ]
};

// QUIZ VARIABLES

let currentQuestion = 0;
let score = 0;
let selectedQuestions = [];
let currentCategory = "";
let answered = false;

// RANDOM QUESTION SELECTION

function shuffleQuestions(array) {

    let shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

// START QUIZ

function startQuiz(category) {

    currentCategory = category;

    selectedQuestions =
        shuffleQuestions(questionBank[category]).slice(0, 5);

    currentQuestion = 0;
    score = 0;

    document.getElementById("welcome-screen")
        .classList.add("hidden");

    document.getElementById("result-screen")
        .classList.add("hidden");

    document.getElementById("quiz-screen")
        .classList.remove("hidden");

    document.getElementById("category-name").textContent =
        category === "logic"
            ? "🧩 Logical Thinking"
            : "💻 Programming";

    showQuestion();
}

// DISPLAY QUESTION

function showQuestion() {

    answered = false;

    const q = selectedQuestions[currentQuestion];

    document.getElementById("question-number").textContent =
        `Question ${currentQuestion + 1} of 5`;

    document.getElementById("question").textContent =
        q.question;

    document.getElementById("score").textContent =
        `Score: ${score}`;

    document.getElementById("feedback").textContent = "";

    document.getElementById("hint-box").classList.add("hidden");

    document.getElementById("hint-btn").textContent =
        "💡 Show Hint";

    document.getElementById("hint-btn").classList.remove("hidden");

    document.getElementById("next-btn").classList.add("hidden");

    document.getElementById("progress-bar").style.width =
        (currentQuestion / 5) * 100 + "%";

    const optionsContainer =
        document.getElementById("options");

    optionsContainer.innerHTML = "";

    // Shuffle answer options too
    const shuffledOptions = shuffleQuestions(q.options);

    shuffledOptions.forEach(option => {

        const button = document.createElement("button");

        button.className = "option-btn";
        button.textContent = option;

        button.onclick = () => checkAnswer(button, option);

        optionsContainer.appendChild(button);
    });
}

// SHOW OR HIDE HINT

function toggleHint() {

    const hintBox = document.getElementById("hint-box");
    const hintButton = document.getElementById("hint-btn");

    hintBox.classList.toggle("hidden");

    if (hintBox.classList.contains("hidden")) {

        hintButton.textContent = "💡 Show Hint";

    } else {

        hintBox.textContent =
            "💡 Hint: " + selectedQuestions[currentQuestion].hint;

        hintButton.textContent = "Hide Hint";
    }
}

// CHECK ANSWER

function checkAnswer(button, selectedAnswer) {

    if (answered) return;

    answered = true;

    const q = selectedQuestions[currentQuestion];

    const feedback = document.getElementById("feedback");

    document.querySelectorAll(".option-btn").forEach(btn => {

        btn.disabled = true;

        if (btn.textContent === q.answer) {
            btn.classList.add("correct");
        }
    });

    if (selectedAnswer === q.answer) {

        score++;

        feedback.textContent = "✓ Correct! Excellent thinking.";
        feedback.style.color = "#28a745";

    } else {

        button.classList.add("wrong");

        feedback.textContent =
            "✗ Incorrect! Correct answer: " + q.answer;

        feedback.style.color = "#dc3545";
    }

    document.getElementById("score").textContent =
        `Score: ${score}`;

    document.getElementById("hint-btn").classList.add("hidden");

    const nextButton = document.getElementById("next-btn");

    nextButton.classList.remove("hidden");

    nextButton.textContent =
        currentQuestion === 4
            ? "View Results →"
            : "Next Question →";
}

// NEXT QUESTION

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < 5) {

        showQuestion();

    } else {

        showResults();
    }
}

// RESULTS

function showResults() {

    document.getElementById("quiz-screen")
        .classList.add("hidden");

    document.getElementById("result-screen")
        .classList.remove("hidden");

    document.getElementById("progress-bar").style.width = "100%";

    document.getElementById("final-score").textContent =
        `${score} / 5`;

    let message;

    if (score === 5) {
        message = "Outstanding! Perfect performance! 🎉";
    } else if (score >= 3) {
        message = "Great work! Keep challenging yourself.";
    } else {
        message = "Keep practising. Every challenge makes you better!";
    }

    document.getElementById("result-message").textContent =
        message;
}

// RETURN HOME AND GET A NEW RANDOM SET

function backToHome() {

    document.getElementById("result-screen")
        .classList.add("hidden");

    document.getElementById("quiz-screen")
        .classList.add("hidden");

    document.getElementById("welcome-screen")
        .classList.remove("hidden");
}
