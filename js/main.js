import { state, difficultySelect, themeToggle } from "./state.js";
import { loadHighScore, loadTheme, toggleTheme } from "./storage.js";
import { gameLoop, resetGame, startCountdown } from "./game.js";

let loopTimer = null;

function startLoop() {
    clearInterval(loopTimer);
    loopTimer = setInterval(gameLoop, Number(difficultySelect.value));
}

document.addEventListener("keydown", (event) => {
    if (state.gameOver && (event.key === " " || event.key === "Enter")) {
        resetGame();
        return;
    }

    const { direction } = state;

    switch (event.key) {
        case "ArrowUp":
            if (direction.y !== 1) state.direction = { x: 0, y: -1 };
            break;
        case "ArrowDown":
            if (direction.y !== -1) state.direction = { x: 0, y: 1 };
            break;
        case "ArrowLeft":
            if (direction.x !== 1) state.direction = { x: -1, y: 0 };
            break;
        case "ArrowRight":
            if (direction.x !== -1) state.direction = { x: 1, y: 0 };
            break;
    }
});

difficultySelect.addEventListener("change", () => {
    startLoop();
    difficultySelect.blur();
});

themeToggle.addEventListener("click", () => {
    toggleTheme();
    themeToggle.blur();
});

// Start everything
loadHighScore();
loadTheme();
startCountdown();
startLoop();