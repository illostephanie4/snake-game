const canvas = document.querySelector("#board");
const ctx = canvas.getContext("2d");

const TILE_SIZE = 20;
const TILE_COUNT = canvas.width / TILE_SIZE; // 20 tiles across

// The plan
// 1. Store the snake as a list of tile positions.
// 2. Draw each segment.
// 3. Every 150ms, move the snake one tile and redraw everything

let snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
];

// which way the snake moves each step: 1 = right, 0 = no vertical movement
let direction = { x: 1, y: 0 };


function drawBoard() {
    for (let row = 0; row < TILE_COUNT; row++) {
        for (let col = 0; col < TILE_COUNT; col++) {
            ctx.fillStyle = (row + col) % 2 === 0 ? "#a7d948" : "#8ecc39";
            ctx.fillRect(col *  TILE_SIZE, row * TILE_SIZE, TILE_SIZE, TILE_SIZE);
        }
    }
}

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

function moveSnake() {
    const newHead = {
        x: snake[0].x + direction.x,
        y: snake[0].y + direction.y,
    };
    snake.unshift(newHead); // add the new head to the front
    snake.pop();
}

function gameLoop() {
    moveSnake();
    drawBoard();
    drawSnake();
}


drawBoard();
drawSnake();
setInterval(gameLoop, 150);