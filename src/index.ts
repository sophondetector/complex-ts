import { Q, resetCanvas } from "./utils.js";
import { ComplexNumber, drawCircle } from "./drawing.js";

const CANVAS_SIZE = 800;
const CELL_SIZE = 10;
// const NUM_CELLS = Math.floor(CANVAS_SIZE / CELL_SIZE);
const BACKGROUND = "grey";
const FILL = "black";

var RADIUS = 100;

const app = Q("#app") as HTMLCanvasElement;
app.width = app.height = CANVAS_SIZE;
const ctx = app.getContext("2d") as CanvasRenderingContext2D;

app.addEventListener("click", (e) => {
    let z = new ComplexNumber(e.offsetX, e.offsetY);
    drawCircle(ctx, z, RADIUS, CELL_SIZE, FILL);
});

Q("#radius-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        RADIUS = parseFloat(Q("#radius-input").value);
    }
    Q("#show-radius").textContent = String(RADIUS);
});

Q("#reset-button").addEventListener("click", () => {
    resetCanvas(ctx, BACKGROUND, CANVAS_SIZE);
});

console.log("index loaded");
