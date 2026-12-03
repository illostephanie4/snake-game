import { canvas, ctx, TILE_SIZE, TILE_COUNT, state } from "./state.js";

export function drawBoard() {
    for (let row = 0; row < TILE_COUNT; row++) {
        for (let col = 0; col < TILE_COUNT; col++) {
            ctx.fillStyle = (row + col) % 2 === 0 ? "#a7d948" : "#8ecc39";
            ctx.fillRect(col * TILE_SIZE, row * TILE_SIZE, TILE_SIZE, TILE_SIZE);
        }
    }
}

export function drawSnake() {
    ctx.fillStyle = "#2f5be7";
    state.snake.forEach((segment) => {
        ctx.fillRect(
            segment.x * TILE_SIZE,
            segment.y * TILE_SIZE,
            TILE_SIZE - 1,
            TILE_SIZE - 1
        );
    });
}

export function drawFood() {
    ctx.fillStyle = "#e63946";
    ctx.fillRect(
        state.food.x * TILE_SIZE,
        state.food.y * TILE_SIZE,
        TILE_SIZE - 1,
        TILE_SIZE - 1
    );
}

export function drawGameOver() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "bold 32px system-ui, sans-serif";
    ctx.fillText("Game Over", canvas.width / 2, canvas.height / 2 - 10);

    ctx.font = "18px system-ui, sans-serif";
    ctx.fillText("Press Space to restart", canvas.width / 2, canvas.height / 2 + 25);
}

export function drawCountdown() {
    drawBoard();
    drawFood();
    drawSnake();

    ctx.save();
    ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 96px system-ui, sans-serif";
    ctx.fillText(state.countdown, canvas.width / 2, canvas.height / 2);
    ctx.restore();
}