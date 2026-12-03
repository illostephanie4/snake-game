# Snake Game

A classic Snake game that runs in the browser. It's built with vanilla JavaScript
and the HTML Canvas, with no frameworks or libraries.

**[Play it live](https://illostephanie4.github.io/snake-game/)**

![Snake game screenshot](screenshot.png)

## Features

- Smooth grid-based snake movement on an HTML Canvas
- Arrow-key controls, with protection against reversing into yourself
- Score and a **high score saved in the browser** (`localStorage`)
- Three difficulty levels: Easy, Medium, and Hard
- A 3-2-1 countdown before every round, so you're never caught off guard
- Wall and self-collision detection with a Game Over screen
- Restart with Space or Enter
- Dark mode that remembers your choice
- Food never spawns on top of the snake's body

## How to Play

| Key | Action |
|---|---|
| Arrow keys | Steer the snake |
| Space or Enter | Restart after Game Over |

Eat the red food to grow and score points. The game ends if you hit a wall or
your own body. Pick a harder difficulty to make the snake move faster.

## Built With

- HTML5 (Canvas API)
- CSS3 (CSS variables for theming, Flexbox)
- JavaScript (ES6+ modules)

## Project Structure

```
snake-game/
├── index.html
├── css/
│   └── style.css
└── js/
    ├── main.js       # Entry point: loads settings, connects events, starts the game
    ├── state.js      # Shared game state and DOM elements
    ├── storage.js    # High score and theme saved in localStorage
    ├── draw.js       # All canvas drawing functions
    └── game.js       # Game logic: movement, collisions, countdown, game loop
```

Each file has a single job. `main.js` is the only file that knows about all the
others, and the dependencies only flow one way, which avoids circular imports.

## How It Works

1. **State:** the snake is an array of `{ x, y }` tile positions, with the head
   at index 0. All values that change during play live in one `state` object.
2. **Movement:** every tick, a new head is added in the current direction and the
   tail is removed. When food is eaten, the tail is kept, so the snake grows.
3. **Game loop:** `setInterval` runs the update-then-redraw cycle. The interval
   is set by the difficulty level.
4. **Collisions:** the new head position is checked against the walls and
   against the snake's own body before the snake moves.
5. **Food placement:** the game builds a list of all free tiles and picks one at
   random, so food never appears under the snake.
6. **Persistence:** the high score and theme choice are saved with `localStorage`.

## Running Locally

The game uses ES modules, which browsers block when you open a file directly.
You need to serve it from a local server.

```bash
git clone https://github.com/illostephanie4/snake-game.git
cd snake-game
```

Then either:

- Open the folder in VS Code, install the **Live Server** extension, right-click
  `index.html` and choose **Open with Live Server**, or
- Run `npx serve` in the folder and open the address it prints.

## What I Learned

- Using the Canvas API to draw shapes and text
- Building a game loop with `setInterval` and `clearInterval`
- Managing game state and splitting code into ES modules
- Handling keyboard events
- Array methods such as `some`, `forEach`, `map`, `unshift` and `pop`
- Saving and loading data with `localStorage`
- Theming with CSS variables

## Future Improvements

- [ ] Touch and swipe controls for mobile
- [ ] Pause with the P key
- [ ] Sound effects
- [ ] Prevent a fast double key press from reversing the snake
- [ ] Speed that increases as the score grows
- [ ] Wrap-around walls mode

## License

MIT