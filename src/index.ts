import { Q } from "./utils.js";
import { ComplexNumber, drawCircle } from "./drawing.js";
import { Board } from "./board.js";

const CELL_NUM = 20;
const CANVAS_RES = 800;
const FILL = "black";
const BACKGROUND = "grey";
const GRID_PRIMARY = "lightgrey";

const app = Q("#app") as HTMLCanvasElement;
app.width = app.height = CANVAS_RES;
const ctx = app.getContext("2d") as CanvasRenderingContext2D;
const board = new Board(
    ctx,
    CANVAS_RES,
    CELL_NUM,
    FILL,
    BACKGROUND,
    GRID_PRIMARY
);

var GRID = true;
var RADIUS = 100;

GRID && board.showGrid();

Q("#show-radius").textContent = String(RADIUS);

Q("#reset-button").addEventListener("click", () => {
    board.reset();
    GRID && board.showGrid();
});

Q("#grid-button").addEventListener("click", () => {
    GRID ? board.hideGrid() : board.showGrid();
    GRID = !GRID;
});

Q("#radius-input").oninput = function () {
    RADIUS = this.value;
    Q("#show-radius").textContent = String(RADIUS);
};

app.addEventListener("click", (e) => {
    let z = new ComplexNumber(e.offsetX, e.offsetY);
    drawCircle(board.ctx, z, RADIUS, CANVAS_RES / CELL_NUM, FILL);
});

console.log("index loaded");
