import { state, scoreEl, TILE_COUNT, START_SNAKE } from "./state.js";
import { updateHighScore } from "./storage.js";
import {
    drawBoard,
    drawSnake,
    drawFood,
    drawGameOver,
    drawCountdown,
} from "./draw.js";

let countdownTimer = null;

function placeFood() {
    // Step 1: collect every tile that is NOT occupied by the snake
    const freeTiles = [];

    for (let x = 0; x < TILE_COUNT; x++) {
        for (let y = 0; y < TILE_COUNT; y++) {
            const occupied = state.snake.some(
                (segment) => segment.x === x && segment.y === y
            );
            if (!occupied) {
                freeTiles.push({ x, y });
            }
        }
    }

    // Step 2: pick one free tile at random
    const randomIndex = Math.floor(Math.random() * freeTiles.length);
    state.food = freeTiles[randomIndex];
}

function hitsWall(head) {
    return (
        head.x < 0 ||
        head.x >= TILE_COUNT ||
        head.y < 0 ||
        head.y >= TILE_COUNT
    );
}

function hitsSelf(head) {
    return state.snake.some(
        (segment) => segment.x === head.x && segment.y === head.y
    );
}

function moveSnake() {
    const head = state.snake[0];
    const newHead = {
        x: head.x + state.direction.x,
        y: head.y + state.direction.y,
    };

    if (hitsWall(newHead) || hitsSelf(newHead)) {
        state.gameOver = true;
        return;
    }

    state.snake.unshift(newHead);

    if (newHead.x === state.food.x && newHead.y === state.food.y) {
        state.score++;
        scoreEl.textContent = state.score;
        updateHighScore();
        placeFood();
    } else {
        state.snake.pop();
    }
}

export function startCountdown() {
    clearInterval(countdownTimer);
    state.countdown = 3;
    drawCountdown();

    countdownTimer = setInterval(() => {
        state.countdown--;
        if (state.countdown > 0) {
            drawCountdown();
        } else {
            clearInterval(countdownTimer);
        }
    }, 1000);
}

export function resetGame() {
    state.snake = START_SNAKE.map((segment) => ({ ...segment }));
    state.direction = { x: 1, y: 0 };
    state.score = 0;
    scoreEl.textContent = state.score;
    state.gameOver = false;
    placeFood();
    startCountdown();
}

export function gameLoop() {
    if (state.gameOver || state.countdown > 0) return;

    moveSnake();
    drawBoard();
    drawFood();
    drawSnake();

    if (state.gameOver) drawGameOver();
}