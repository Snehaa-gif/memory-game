# Memory Game

A card-matching memory game built with **HTML**, **CSS** and **JavaScript (DOM manipulation)**. No libraries or frameworks.

## How to play
1. All 16 cards start face-down.
2. Click a card to flip it, then click a second card.
3. If the two cards match, they stay face-up.
4. If they don't match, they flip back after a short delay.
5. Find all 8 pairs to win. Try to do it in as few moves and as little time as possible.
6. Press **Restart** at any time to reshuffle and start over.

## Features
- Cards are shuffled randomly at the start of every game (Fisher-Yates shuffle).
- 3D flip animation, with a highlight for matched pairs and a shake for wrong ones.
- Move counter, timer and pairs-found counter.
- Win screen with your final moves and time.
- Responsive layout that works on desktop and mobile.
- Cards are buttons, so the game can also be played with the keyboard (Tab + Enter).

## Set up
No installation needed.

1. Clone the repository:
   ```
   git clone https://github.com/Snehaa-gif/memory-game.git
   ```
2. Open `index.html` in any modern browser.

## Project structure
```
index.html   page layout: header, stats, board and win message
style.css    styling, flip animation and responsive rules
script.js    game logic: shuffle, flip, match checking, timer, restart
```
