import { Q } from "./utils.js";
import { ComplexNumber, drawCircle } from "./drawing.js";
import { CanvasBoard } from "./board.js";

const CANVAS_SIZE = 800;
const CELL_SIZE = 10;
const BACKGROUND = "grey";
const FILL = "black";
const GRID_PRIMARY = "white";

var RADIUS = 100;

const app = Q("#app") as HTMLCanvasElement;
app.width = app.height = CANVAS_SIZE;
const ctx = app.getContext("2d") as CanvasRenderingContext2D;
const board = new CanvasBoard(CANVAS_SIZE, CELL_SIZE, ctx, BACKGROUND, FILL);
console.log(board.cellArray.length);

board.drawGrid(GRID_PRIMARY);

Q("#reset-button").addEventListener("click", () => {
    board.reset();
});

app.addEventListener("click", (e) => {
    let z = new ComplexNumber(e.offsetX, e.offsetY);
    drawCircle(board.ctx, z, RADIUS, CELL_SIZE, FILL);
});

Q("#radius-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        RADIUS = parseFloat(Q("#radius-input").value);
    }
    Q("#show-radius").textContent = String(RADIUS);
});

console.log("index loaded");
