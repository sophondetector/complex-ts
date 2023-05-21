import { Q } from "./utils.js";
import { Board } from "./board.js";
import { testDraw } from "./drawing.js";

const CELL_NUM = 20;
const CANVAS_RES = 800;
const FILL = "black";
const BACKGROUND = "grey";
const GRID_PRIMARY = "rgba(255, 255, 255, 700)";
const GRID_WIDTH = 1;
const GRID_MARGIN = true;

var RADIUS = 100;
var SHOW_GRID = true;

const app = Q("#app") as HTMLCanvasElement;
app.width = app.height = CANVAS_RES;
const ctx = app.getContext("2d") as CanvasRenderingContext2D;
const board = new Board(
    ctx,
    CANVAS_RES,
    CELL_NUM,
    FILL,
    GRID_PRIMARY,
    BACKGROUND,
    GRID_WIDTH,
    GRID_MARGIN
);

Q("#reset-button").addEventListener("click", () => {
    board.reset();
    SHOW_GRID && board.showGrid();
});

Q("#grid-button").addEventListener("click", () => {
    SHOW_GRID ? board.hideGrid() : board.showGrid();
    SHOW_GRID = !SHOW_GRID;
});

Q("#radius-input").oninput = function () {
    RADIUS = this.value;
    Q("#show-radius").textContent = `${RADIUS}`;
};

app.addEventListener("click", (e) => {
    const Coord = { x: e.offsetX, y: e.offsetY };
    board.fillCellPx(Coord);
});

window.addEventListener("load", () => {
    SHOW_GRID && board.showGrid();

    Q("#show-radius").textContent = `${RADIUS}`;

    // testDraw(ctx);

    console.log(`loading done`);
});
