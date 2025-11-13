
const randomNumber = Math.floor(Math.random() * 100) + 1;

let guess;
let attempts = 0;

alert("Welcome to the Number Guessing Game!");


while (true) {
  guess = parseInt(prompt("Enter your guess (1-100):"));
  attempts++;


  if (isNaN(guess) || guess < 1 || guess > 100) {
    alert("Please enter a valid number between 1 and 100.");
    continue;
  }


  if (guess < randomNumber) {
    alert("Too low! Try again.");
  } else if (guess > randomNumber) {
    alert("Too high! Try again.");
  } else {
    alert(`🎉 Correct! The number was ${randomNumber}. You guessed it in ${attempts} tries.`);
    break;
  }
}
