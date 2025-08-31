const readline = require("readline");

function runGame(questions) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const word = "HANGMAN"; 
  let qIndex = 0;         

  function askQuestion() {
    if (qIndex >= questions.length) {
      console.log("✅ Quiz finished. Thanks for playing!");
      rl.close();
      return;
    }

    const { question, answer, hint } = questions[qIndex];
    let attempts = 0;
    const maxAttempts = word.length;

    console.log(question);

    function handleGuess() {
      rl.question("> ", (input) => {
        const guess = input.trim().toLowerCase();

        if (guess === answer.toLowerCase()) {
          console.log("🎉 Congratulations! You've guessed the word correctly.\n");
          qIndex++;
          askQuestion();
          return;
        }

        attempts++;
        console.log(word.substring(0, attempts));

        if (attempts === maxAttempts - 1) {
          console.log("💡 Hint:", hint);
        }

        if (attempts >= maxAttempts) {
          console.log(`☠️ Game over! The word was: ${answer}\n`);
          qIndex++;
          askQuestion();
          return;
        }

        handleGuess();
      });
    }

    handleGuess();
  }

  askQuestion();
}

module.exports = { runGame };

if (require.main === module) {
  const questions = [
    {
      question: "What data structure holds multiple values in a single variable?",
      answer: "array",
      hint: "Data structure that holds multiple values",
    },
    {
      question: "What programming language is mainly used for web development?",
      answer: "javascript",
      hint: "It starts with 'Java' but is not Java",
    },
  ];

  runGame(questions);
}
