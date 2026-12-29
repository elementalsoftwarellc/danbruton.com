

const wordList = [
    "apple", "table", "chair", "river", "ocean", "beach", "heart", "music", "light", "cloud",
    "happy", "smile", "laugh", "bread", "pizza", "happy", "watch", "phone", "green", "white",
    "black", "yellow", "house", "garden", "smoke", "dream", "night", "beard", "daisy", "lucky",
    "paint", "queen", "teeth", "sunny", "world", "woman", "water", "stone", "peace", "happy",
    "tiger", "tulip", "beast", "beats", "chair", "dance", "flame", "great", "honor", "image",
    "knife", "loved", "magic", "never", "piano", "queen", "ready", "space", "train", "union",
    "valor", "waste", "xerox", "young", "zebra", "angel", "bloom", "cloud", "daddy", "early",
    "faith", "glass", "happy", "igloo", "jolly", "knight", "lunar", "merry", "noble", "ocean",
    "peace", "quiet", "ribbon", "shine", "tiara", "upset", "vivid", "wings", "xenon", "young",
    "zesty",
  ];

// Define the target word
let targetWord = getRandomWord();
console.log(targetWord);

// Global variables
let attempts = 0;
const maxAttempts = 6;
let lettersUsed = new Set();

// DOM elements
const guessInput = document.getElementById("guess-input");
const guessButton = document.getElementById("guess-button");
const resetButton = document.getElementById("reset-button");
const feedbackContainer = document.getElementById("feedback-container");
const keyboardKeys = document.getElementsByClassName("keyboard-key");
const usedLettersContainer = document.createElement("div");
usedLettersContainer.className = "used-letters";
document.body.appendChild(usedLettersContainer);

// Event listeners
guessButton.addEventListener("click", handleGuess);
resetButton.addEventListener("click", resetGame);

for (let key of keyboardKeys) {
  key.addEventListener("click", () => {
    guessInput.value += key.textContent;
  });
}

function getRandomWord() {
    const randomIndex = Math.floor(Math.random() * wordList.length);
    return wordList[randomIndex].toUpperCase();
}

// Function to handle the guess
function handleGuess() {
  const guess = guessInput.value.toUpperCase();

  if (guess.length !== 5) {
    alert("Please enter a five-letter word.");
    return;
  }

  if (guess === targetWord) {
    showFeedback("Congratulations! You guessed the word.", "green");
    disableGuessing();
    const feedback = getFeedback(guess);
  } else {
    attempts++;
    if (attempts === maxAttempts) {
      showFeedback("Game Over. The word was: " + targetWord, "red");
      disableGuessing();
    } else {
      const feedback = getFeedback(guess);
      showFeedback(feedback, "black");
    }
  }
  guessInput.value = "";
  lettersUsed.add(guess);
  updateUsedLetters();
}

// Function to provide feedback on the guess
function getFeedback(guess) {
    const feedbackDiv = document.createElement("div");
    feedbackDiv.classList.add("feedback-row");
  
    for (let i = 0; i < guess.length; i++) {
      const letterDiv = document.createElement("div");
      letterDiv.classList.add("letter-square");
  
      if (guess[i] === targetWord[i]) {
        letterDiv.style.backgroundColor = "green";
        // Update keyboard key color for correct letter in the correct location
        updateKeyboardKeyColor(guess[i], "green");
      } else if (targetWord.includes(guess[i])) {
        letterDiv.style.backgroundColor = "#c8b653";
        // Update keyboard key color for correct letter in the incorrect location
        updateKeyboardKeyColor(guess[i], "#c8b653");
      } else {
        letterDiv.style.backgroundColor = "gray";
        // Update keyboard key color for incorrect letter
        updateKeyboardKeyColor(guess[i], "gray");
      }
  
      letterDiv.textContent = guess[i];
      feedbackDiv.appendChild(letterDiv);
    }
  
    feedbackContainer.appendChild(feedbackDiv);
  }
  
  // Function to update the color of the keyboard keys
  function updateKeyboardKeyColor(letter, color) {
    for (let key of keyboardKeys) {
      if (key.textContent === letter) {
        key.style.backgroundColor = color;
        key.style.color = 'white';
      }
    }
  }
  
  

// Function to show feedback on the page
function showFeedback(text, color) {
  const feedbackElement = document.createElement("p");
  feedbackElement.style.color = color;
  feedbackElement.style.fontSize='36px';
  feedbackElement.textContent = text;
  feedbackContainer.appendChild(feedbackElement);
}

// Function to disable guessing after winning or losing
function disableGuessing() {
  guessInput.disabled = true;
  guessButton.disabled = true;
}

// Function to reset the game
function resetGame() {
  attempts = 0;
  feedbackContainer.innerHTML = "";
  guessInput.disabled = false;
  guessButton.disabled = false;
  lettersUsed.clear();
  updateUsedLetters();
}

// Function to update the letters used
function updateUsedLetters() {
  document.getElementById('color-description').style.visibility='visible';
  usedLettersContainer.textContent = "Letters used: ";
  lettersUsed.forEach((letter) => {
    const letterSpan = document.createElement("span");
    letterSpan.textContent = letter + " ";
    usedLettersContainer.appendChild(letterSpan);
  });
}
