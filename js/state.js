export const canvas = document.querySelector("#board");
export const ctx = canvas.getContext("2d");

export const TILE_SIZE = 20;
export const TILE_COUNT = canvas.width / TILE_SIZE;

export const scoreEl = document.querySelector("#score");
export const highScoreEl = document.querySelector("#high-score");
export const difficultySelect = document.querySelector("#difficulty");
export const themeToggle = document.querySelector("#theme-toggle");

export const START_SNAKE = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
];

// All the values that change during the game live in ONE object.
export const state = {
    snake: START_SNAKE.map((segment) => ({ ...segment })),
    direction: { x: 1, y: 0 },
    food: { x: 5, y: 5 },
    score: 0,
    highScore: 0,
    gameOver: false,
    countdown: 0,
};