/* =========================================================
   Memory Game
   Flip two cards at a time and find all 8 matching pairs.
   ========================================================= */

// The 8 card faces. Each one appears twice on the board.
const SYMBOLS = ["🍎", "🚀", "🐶", "🎸", "🌈", "⚽", "🍕", "🦋"];

// How long a wrong pair stays visible before flipping back (ms)
const FLIP_BACK_DELAY = 900;

// ---------- DOM elements ----------
const board = document.getElementById("board");
const movesEl = document.getElementById("moves");
const timerEl = document.getElementById("timer");
const pairsEl = document.getElementById("pairs");
const restartBtn = document.getElementById("restart-btn");
const winOverlay = document.getElementById("win-overlay");
const finalMovesEl = document.getElementById("final-moves");
const finalTimeEl = document.getElementById("final-time");
const playAgainBtn = document.getElementById("play-again-btn");

// ---------- Game state ----------
const state = {
  flippedCards: [],  // cards currently face-up and not yet matched (max 2)
  matchedPairs: 0,   // how many pairs have been found
  moves: 0,          // one move = two cards turned over
  lockBoard: false,  // true while a wrong pair is flipping back
  seconds: 0,        // time played
  timerId: null,     // setInterval id for the timer
  timerStarted: false,
};

/**
 * Shuffle an array in place using the Fisher-Yates algorithm,
 * so every order is equally likely.
 */
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

/** Turn seconds into a "mm:ss" string. */
function formatTime(totalSeconds) {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

/** Start the timer the first time a card is flipped. */
function startTimer() {
  if (state.timerStarted) return;
  state.timerStarted = true;
  state.timerId = setInterval(() => {
    state.seconds++;
    timerEl.textContent = formatTime(state.seconds);
  }, 1000);
}

function stopTimer() {
  clearInterval(state.timerId);
  state.timerId = null;
}

/** Update the moves and pairs counters on screen. */
function updateStats() {
  movesEl.textContent = state.moves;
  pairsEl.textContent = state.matchedPairs;
}

/**
 * Build one card element.
 * Each card is a <button> so it also works with the keyboard.
 */
function createCard(symbol) {
  const card = document.createElement("button");
  card.className = "card";
  card.type = "button";
  card.dataset.symbol = symbol;
  card.setAttribute("aria-label", "Hidden card");

  card.innerHTML = `
    <span class="card-face card-back"></span>
    <span class="card-face card-front">${symbol}</span>
  `;

  card.addEventListener("click", () => handleCardClick(card));
  return card;
}

/** What happens when the player clicks a card. */
function handleCardClick(card) {
  // Ignore clicks while a wrong pair is flipping back,
  // and on cards that are already face-up.
  if (state.lockBoard) return;
  if (card.classList.contains("flipped") || card.classList.contains("matched")) return;

  startTimer();

  card.classList.add("flipped");
  card.setAttribute("aria-label", `Card ${card.dataset.symbol}`);
  state.flippedCards.push(card);

  // Wait for a second card before checking
  if (state.flippedCards.length === 2) {
    state.moves++;
    updateStats();
    checkForMatch();
  }
}

/** Compare the two face-up cards. */
function checkForMatch() {
  const [first, second] = state.flippedCards;
  const isMatch = first.dataset.symbol === second.dataset.symbol;

  if (isMatch) {
    keepMatchedPair(first, second);
  } else {
    flipBackPair(first, second);
  }
}

/** Matching pair: keep both cards face-up. */
function keepMatchedPair(first, second) {
  first.classList.add("matched");
  second.classList.add("matched");
  first.disabled = true;
  second.disabled = true;

  state.flippedCards = [];
  state.matchedPairs++;
  updateStats();

  if (state.matchedPairs === SYMBOLS.length) {
    endGame();
  }
}

/** Not a match: show them briefly, then turn them back over. */
function flipBackPair(first, second) {
  state.lockBoard = true;
  first.classList.add("wrong");
  second.classList.add("wrong");

  setTimeout(() => {
    [first, second].forEach((card) => {
      card.classList.remove("flipped", "wrong");
      card.setAttribute("aria-label", "Hidden card");
    });
    state.flippedCards = [];
    state.lockBoard = false;
  }, FLIP_BACK_DELAY);
}

/** All pairs found: stop the clock and show the win message. */
function endGame() {
  stopTimer();
  finalMovesEl.textContent = state.moves;
  finalTimeEl.textContent = formatTime(state.seconds);

  // Small pause so the last card finishes flipping first
  setTimeout(() => {
    winOverlay.hidden = false;
    playAgainBtn.focus();
  }, 600);
}

/** Reset everything and deal a freshly shuffled board. */
function startGame() {
  stopTimer();

  state.flippedCards = [];
  state.matchedPairs = 0;
  state.moves = 0;
  state.lockBoard = false;
  state.seconds = 0;
  state.timerStarted = false;

  timerEl.textContent = formatTime(0);
  updateStats();
  winOverlay.hidden = true;

  // Two of each symbol, shuffled
  const deck = shuffle([...SYMBOLS, ...SYMBOLS]);

  board.innerHTML = "";
  deck.forEach((symbol) => board.appendChild(createCard(symbol)));
}

// ---------- Event listeners ----------
restartBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);

// Start the first game when the page loads
startGame();
