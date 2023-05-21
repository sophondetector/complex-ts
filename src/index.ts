import { Q } from "./utils.js";
import { Board } from "./board.js";
// import { testDraw } from "./drawing.js";

var CELL_FILL: string | CanvasGradient = "lightblue";
const CELL_NUM = 20;
const CANVAS_RES = 800;
const BACKGROUND = "grey";
const GRID_PRIMARY = "rgba(255, 255, 255, 700)";
const GRID_WIDTH = 1;
const GRID_MARGIN = true;

var RADIUS = 100;

const app = Q("#app") as HTMLCanvasElement;
app.width = app.height = CANVAS_RES;
const ctx = app.getContext("2d") as CanvasRenderingContext2D;

const getGrad = () => {
    const g = ctx.createLinearGradient(0, 0, CANVAS_RES, CANVAS_RES);
    g.addColorStop(0.0, "green");
    g.addColorStop(1.0, "blue");
    return g;
};
CELL_FILL = getGrad();

const board = new Board(
    ctx,
    CANVAS_RES,
    CELL_NUM,
    CELL_FILL,
    GRID_PRIMARY,
    BACKGROUND,
    GRID_WIDTH,
    GRID_MARGIN,
    false
);

Q("#reset-button").addEventListener("click", () => {
    board.toggleGrid();
    board.reset();
    board.toggleGrid();
});

Q("#grid-button").addEventListener("click", () => {
    board.toggleGrid();
});

Q("#radius-input").oninput = function () {
    RADIUS = this.value;
    Q("#show-radius").textContent = `${RADIUS}`;
};

app.addEventListener("click", (e) => {
    board.fillCellPx({ x: e.offsetX, y: e.offsetY });
});

window.addEventListener("load", () => {
    Q("#show-radius").textContent = `${RADIUS}`;

    // testDraw(ctx);
    // ctx.stroke(new Path2D("M10 10 h 80 v 80 h -80 Z"));

    console.log(`loading done`);
});
