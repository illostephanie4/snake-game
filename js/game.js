const canvas = document.querySelector("#board");
const ctx = canvas.getContext("2d");

const TILE_SIZE = 20;
const TILE_COUNT = canvas.width / TILE_SIZE; // 20 tiles across

// The snake: plan
// 1. Store the snake as a list of tile positions.
// 2. Draw each segment.
// 3. Every 150ms, move the snake one tile and redraw everything

// Arrow key controls and food: plan
// 1. Listen for arrow key presses and change direction.
// 2. Stop the snake from reversing into itself.
// 3. Place food at random tile, draw it, and grow the snake when it's eaten
// 4. Update the score.

// Walls, self-collision, game over, and restart
// the plan
// 1. Add a gameOver flag that tracks whether the game has ended
// 2. Check each new head position for a wall or self-collision
// 3. Show a "Game over" message
// 4. LEt the player restart with space or Enter.

// High score and difficulty selector
// the plan
// 1. Add a high score display to the page.
// 2. Save the high score in localStorage so it survives a refresh
// 3. Add a difficulty dropdown that changes the snake's speed

// Dark mode that remembers your choice
// the plan
// 1. Move the page colours into CSS variables.
// 2. Add a dark theme that applies when <body> has a dark class.
// 3. Add a toggle button.
// 4. Save the choice in localStorage and restore it on load.

// Countdown screen
// The plan
// 1. Add a countdown variable that holds 3, 2, 1, then 0 (0 means "go")
// 2. Draw the number over the board.
// 3. Make the game loop do nothing until the countdown reaches 0.
// 4. Run the countdown on page load and after every restart.

let snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
];

// which way the snake moves each step: 1 = right, 0 = no vertical movement
let direction = { x: 1, y: 0 };

// position of food
let food = { x: 5, y: 5 };
let score = 0;

// Game over variable
let gameOver = false;

// Countdown variables
let countdown = 0;
let countdownTimer = null;

// High Score variables
const HIGH_SCORE_KEY = "snakeHighScore";
const highScoreEl = document.querySelector("#high-score");

let highScore = Number(localStorage.getItem(HIGH_SCORE_KEY)) || 0;
highScoreEl.textContent = highScore;

const scoreEl = document.querySelector("#score");

// Function for board
function drawBoard() {
    for (let row = 0; row < TILE_COUNT; row++) {
        for (let col = 0; col < TILE_COUNT; col++) {
            ctx.fillStyle = (row + col) % 2 === 0 ? "#a7d948" : "#8ecc39";
            ctx.fillRect(col *  TILE_SIZE, row * TILE_SIZE, TILE_SIZE, TILE_SIZE);
        }
    }
}

// Functions for snake
function drawSnake() {
    ctx.fillStyle = "#2f5be7";
    snake.forEach((segment) => {
        ctx.fillRect(
            segment.x * TILE_SIZE,
            segment.y * TILE_SIZE,
            TILE_SIZE - 1,
            TILE_SIZE - 1
        );
    });
}

// Collision Check Functions

function hitsWall(head) {
    return (
        head.x < 0 ||
        head.x >= TILE_COUNT ||
        head.y < 0 ||
        head.y >= TILE_COUNT
    );
}

function hitsSelf(head) {
    return snake.some((segment) => segment.x === head.x && segment.y === head.y);
}

// function for updating High score
function updateHighScore() {
    if (score > highScore) {
        highScore = score;
        highScoreEl.textContent = highScore;
        localStorage.setItem(HIGH_SCORE_KEY, highScore);
    }
}

// move snake function
function moveSnake() {
    const newHead = {
        x: snake[0].x + direction.x,
        y: snake[0].y + direction.y,
    };

    if (hitsWall(newHead) || hitsSelf(newHead)) {
        gameOver = true;
        return;
    }
    
    snake.unshift(newHead); // add the new head to the front
    
    if (newHead.x === food.x && newHead.y === food.y) {
        score++;
        scoreEl.textContent = score;
        updateHighScore();
        placeFood();
    } else{
        snake.pop();
    }
}

// Functions for Food
function placeFood () {
    food = {
        x: Math.floor(Math.random() * TILE_COUNT),
        y: Math.floor(Math.random() * TILE_COUNT),
    };
}

function drawFood() {
    ctx.fillStyle = "#e63946";
    ctx.fillRect(
        food.x * TILE_SIZE,
        food.y * TILE_SIZE,
        TILE_SIZE - 1,
        TILE_SIZE - 1
    );
}

// Game over message and loop
function drawGameOver() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "bold 32px system-ui, sans-serif";
    ctx.fillText("Game Over", canvas.width / 2, canvas.height / 2 - 10);

    ctx.font = "18px system-ui, sans-serif";
    ctx.fillText("Press Space to restart", canvas.width / 2, canvas.height / 2 + 25);
}

// Restart Function
function resetGame() {
    snake = [
        { x: 10, y:10 },
        { x: 9, y:10 },
        { x: 8, y:10 },
    ];
    direction = { x: 1, y: 0 };
    score = 0;
    scoreEl.textContent = score;
    gameOver = false;
    placeFood();
    startCountdown();
}

function drawCountdown() {
    drawBoard();
    drawFood();
    drawSnake();

    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.5)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 96px system-ui, sans-serif";
    ctx.fillText(countdown, canvas.width / 2, canvas.height / 2);
    ctx.restore();
}

function startCountdown() {
    clearInterval(countdownTimer);
    countdown = 3;
    drawCountdown();

    countdownTimer = setInterval(() => {
        countdown--;
        if (countdown > 0) {
            drawCountdown();
        } else {
            clearInterval(countdownTimer);
        }
    }, 1000);
}

function gameLoop() {
    if (gameOver || countdown > 0) return;

    moveSnake();
    drawBoard();
    drawFood();
    drawSnake();

    if (gameOver) drawGameOver();
}


document.addEventListener("keydown", (event) => {
    if (gameOver && (event.key === " " || event.key === "Enter")) {
        resetGame();
        return;
    }
    switch (event.key) {
        case "ArrowUp":
            if (direction.y !==1) direction = { x: 0, y: -1 };
            break;
        case "ArrowDown":
            if (direction.y !== -1) direction = { x: 0, y: 1 }
            break;
        case "ArrowLeft":
            if (direction.x !== 1) direction = { x: -1, y: 0 }
            break;
        case "ArrowRight":
            if (direction.x !== -1) direction = { x: 1, y: 0 }
            break;
    }
});

// Adding difficulty Selector
const difficultySelect = document.querySelector("#difficulty");
let loopTimer = null;

function startLoop() {
    clearInterval(loopTimer);
    loopTimer = setInterval(gameLoop, Number(difficultySelect.value));
}

difficultySelect.addEventListener("change", () => {
    startLoop();
    difficultySelect.getBoundingClientRect();
});

// Implementing dark mode
const THEME_KEY = "snakeTheme";
const themeToggle = document.querySelector("#theme-toggle");

function applyTheme(theme) {
    document.body.classList.toggle("dark", theme === "dark");
    themeToggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}

applyTheme(localStorage.getItem(THEME_KEY) || "light");

themeToggle.addEventListener("click", () => {
    const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
    applyTheme(newTheme);
    localStorage.setItem(THEME_KEY, newTheme);
    themeToggle.blur();
});

startCountdown();
startLoop();