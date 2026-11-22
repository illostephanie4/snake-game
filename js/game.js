const canvas = document.querySelector("#board");
const ctx = canvas.getContext("2d");

const TILE_SIZE = 20;
const TILE_COUNT = canvas.width / TILE_SIZE; // 20 tiles across

function drawBoard() {
    for (let row = 0; row < TILE_COUNT; row++) {
        for (let col = 0; col < TILE_COUNT; col++) {
            ctx.fillStyle = (row + col) % 2 === 0 ? "#a7d948" : "#8ecc39";
            ctx.fillRect(col *  TILE_SIZE, row * TILE_SIZE, TILE_SIZE, TILE_SIZE);
        }
    }
}

drawBoard()