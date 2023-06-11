import { Board } from "./mods/board.js";
import { abi } from "./mods/complex.js";
import { resetCanvas } from "./mods/drawing.js";
import { Q, QQ, Qbutton, makeFooter } from "./mods/qutils.js";

const TITLE = "automatamata";
var CELL_FILL: string | CanvasGradient = "lightblue";
const CELL_NUM = 20;
const CANVAS_RES = 900;
const BACKGROUND = "grey";
const GRID_PRIMARY = "rgba(255, 255, 255, 700)";
const GRID_WIDTH = 1;
const GRID_MARGIN = true;
const CENTER = abi(CANVAS_RES / 2, CANVAS_RES / 2);

const app = Q("#app") as HTMLCanvasElement;
app.width = app.height = CANVAS_RES;
const ctx = app.getContext("2d") as CanvasRenderingContext2D;

CELL_FILL = ctx.createLinearGradient(0, 0, CANVAS_RES, CANVAS_RES);
CELL_FILL.addColorStop(0.0, "green");
CELL_FILL.addColorStop(1.0, "blue");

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

Q("#control-panel").appendChild(
    Qbutton("reset", () => {
        resetCanvas(ctx, BACKGROUND, CANVAS_RES);
        ctx.fillRect(CENTER.x - 1, CENTER.y - 1, 2, 2);
    })
);

Q("#control-panel").appendChild(
    Qbutton("grid", () => {
        board.toggleGrid();
        ctx.fillRect(CENTER.x - 1, CENTER.y - 1, 2, 2);
    })
);

app.addEventListener("click", (e) => {
    board.fillCellPx({ x: e.offsetX, y: e.offsetY });
});

window.addEventListener("load", () => {
    QQ(".title").forEach((n) => (n.textContent = TITLE));
    makeFooter();
    app.style.backgroundColor = BACKGROUND;
    console.log(`loading done`);
});
