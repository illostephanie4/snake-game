import { state, highScoreEl, themeToggle } from "./state.js";

const HIGH_SCORE_KEY = "snakeHighScore";
const THEME_KEY = "snakeTheme";

export function loadHighScore() {
    state.highScore = Number(localStorage.getItem(HIGH_SCORE_KEY)) || 0;
    highScoreEl.textContent = state.highScore;
}

export function updateHighScore() {
    if (state.score > state.highScore) {
        state.highScore = state.score;
        highScoreEl.textContent = state.highScore;
        localStorage.setItem(HIGH_SCORE_KEY, state.highScore);
    }
}

export function applyTheme(theme) {
    document.body.classList.toggle("dark", theme === "dark");
    themeToggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}

export function loadTheme() {
    applyTheme(localStorage.getItem(THEME_KEY) || "light");
}

export function toggleTheme() {
    const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
    applyTheme(newTheme);
    localStorage.setItem(THEME_KEY, newTheme);
}