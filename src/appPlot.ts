import { Q, QQ, resetCanvas, createPanelButton } from "./utils.js";
import { Board } from "./board.js";
import { xy, rcis, TWOPI, Complex } from "./complex.js";

const TITLE = "SchemeSchemePlotPlot";
const BACKGROUND = "grey";
const GRID_LINE_NUM = 20;
const CANVAS_RES = 800;
const CENTER = xy(CANVAS_RES / 2, CANVAS_RES / 2);

const app = Q("#app") as HTMLCanvasElement;
app.width = app.height = CANVAS_RES;
const ctx = app.getContext("2d") as CanvasRenderingContext2D;
const board = new Board(
    ctx,
    CANVAS_RES,
    GRID_LINE_NUM,
    undefined,
    undefined,
    undefined,
    1,
    false,
    true
);

const plot = (f: (x: number) => number) => {
    ctx.fillStyle = "red";
    for (var i = 0; i < CANVAS_RES; i++) {
        ctx.fillRect(i, CANVAS_RES - f(i), 1, 1);
    }
};

const polarPlot = (g: (th: number) => Complex) => {
    ctx.fillStyle = "blue";
    const dthdt = TWOPI / 1000;
    for (let th = 0; th < TWOPI; th += dthdt) {
        const inner = g(th).Conj();
        const ans = CENTER.Sum(inner);
        ctx.fillRect(ans.x, ans.y, 2, 2);
    }
};

createPanelButton("plotXy", () => {
    plot((x: number) => (x * x) / 1000);
});

createPanelButton("polarPlot", () => {
    polarPlot((th: number) => rcis(300, th));
});

createPanelButton("reset", () => {
    resetCanvas(ctx, BACKGROUND, CANVAS_RES);
    const tmp = ctx.fillStyle;
    ctx.fillStyle = "white";
    ctx.fillRect(CENTER.x - 1, CENTER.y - 1, 2, 2);
    ctx.fillStyle = tmp;
});

createPanelButton("grid", () => {
    board.toggleGrid();
    ctx.fillRect(CENTER.x - 1, CENTER.y - 1, 2, 2);
});

window.addEventListener("load", () => {
    QQ(".title").forEach((n) => (n.textContent = TITLE));
    app.style.backgroundColor = BACKGROUND;
    ctx.fillStyle = "white";
    ctx.fillRect(CENTER.x - 1, CENTER.y - 1, 2, 2);
    console.log(`loading done`);
});
