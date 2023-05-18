import { Q } from "./utils.js";
import { ComplexNumber, drawCircle } from "./drawing.js";
import { Board } from "./board.js";

const CANVAS_SIZE = 800;
const CELL_SIZE = 10; // TODO: why do I have 100 cells and 6400?
const BACKGROUND = "grey";
const FILL = "black";
const GRID_PRIMARY = "lightgrey";

const app = Q("#app") as HTMLCanvasElement;
const ctx = app.getContext("2d") as CanvasRenderingContext2D;
const board = new Board(CANVAS_SIZE, CELL_SIZE, ctx, BACKGROUND, FILL);

var GRID = true;
var RADIUS = 100;

app.width = app.height = CANVAS_SIZE;
board.showGrid(GRID_PRIMARY);
Q("#show-radius").textContent = String(RADIUS);

Q("#reset-button").addEventListener("click", () => {
    board.reset();
    GRID && board.showGrid(GRID_PRIMARY);
});

Q("#grid-button").addEventListener("click", () => {
    GRID ? board.hideGrid() : board.showGrid();
    GRID = !GRID;
});

Q("#radius-input").oninput = function () {
    console.log("slide");
    RADIUS = this.value;
    Q("#show-radius").textContent = String(RADIUS);
};

app.addEventListener("click", (e) => {
    let z = new ComplexNumber(e.offsetX, e.offsetY);
    drawCircle(board.ctx, z, RADIUS, CELL_SIZE, FILL);
});

console.log("index loaded");
