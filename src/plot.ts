import { Q, QQ, resetCanvas, createPanelButton } from "./utils.js";
import { Board } from "./board.js";
import { Complex } from "./complex.js";

const BACKGROUND = "grey";
const GRID_LINE_NUM = 20;
const CANVAS_RES = 700;
const TITLE = "PLOTTY";

const app = Q("#app") as HTMLCanvasElement;
app.width = app.height = CANVAS_RES;
const ctx = app.getContext("2d") as CanvasRenderingContext2D;
const board = new Board(ctx, CANVAS_RES, GRID_LINE_NUM);

QQ(".title").forEach((n) => (n.textContent = TITLE));
createPanelButton("plot");
createPanelButton("reset");
createPanelButton("grid");

const plot = (f: CallableFunction) => {
    ctx.fillStyle = "red";
    for (var i = 0; i < CANVAS_RES; i++) {
        ctx.fillRect(i, CANVAS_RES - f(i), 1, 1);
    }
};

Q("#reset-button").addEventListener("click", () => {
    resetCanvas(ctx, BACKGROUND, CANVAS_RES);
});

Q("#grid-button").addEventListener("click", () => {
    board.toggleGrid();
});

window.addEventListener("load", () => {
    const f = (x: number, a: number = 1000) => (x * x) / a;
    plot(f);
    console.log(`loading done`);
});
