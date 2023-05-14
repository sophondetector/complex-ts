import { Q, resetCanvas } from "./utils.js";
import { drawCircle, drawDiagonal, TWOPI } from "./drawing.js";

const CANVAS_SIZE = 800;
const CELL_SIZE = 10;
const NUM_CELLS = Math.floor(CANVAS_SIZE / CELL_SIZE);
const BACKGROUND = "grey";
const FILL = "black";
const ROOT2 = Math.sqrt(2);

var RADIUS = 100;

const app = Q("#app") as HTMLCanvasElement;
app.width = app.height = CANVAS_SIZE;
const ctx = app.getContext("2d") as CanvasRenderingContext2D;

const getNum = (r: number, spread: number = 0.8) => {
    return (TWOPI * r) / (ROOT2 * spread * CELL_SIZE);
};

app.addEventListener("click", (e) => {
    drawCircle(ctx, { x: e.offsetX, iy: e.offsetY }, RADIUS, {
        sideCells: CELL_SIZE,
        fill: FILL,
        num: getNum(RADIUS),
    });
});

Q("#radius-button").addEventListener("click", () => {
    RADIUS = parseFloat((Q("#radius-input") as HTMLInputElement).value);
    Q("#show-radius").textContent = String(RADIUS);
});

Q("#show-radius").addEventListener("load", () => {
    this.textContent = RADIUS;
});

Q("#draw-button").addEventListener("click", () => {
    drawDiagonal(ctx, NUM_CELLS, CELL_SIZE);
});

Q("#reset-button").addEventListener("click", () => {
    resetCanvas(ctx, BACKGROUND, CANVAS_SIZE);
});

console.log("index loaded");
