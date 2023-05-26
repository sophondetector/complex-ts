import { Q, QQ, resetCanvas, createPanelButton } from "./utils.js";
import { Board } from "./board.js";
import { xy, rcis, Complex, TWOPI } from "./complex.js";

const TITLE = "SchemeSchemePlotPlot";
const BACKGROUND = "grey";
const GRID_LINE_NUM = 20;
const CANVAS_RES = 700;
const CENTER = xy(CANVAS_RES / 2, CANVAS_RES / 2);

const app = Q("#app") as HTMLCanvasElement;
app.width = app.height = CANVAS_RES;
const ctx = app.getContext("2d") as CanvasRenderingContext2D;
const board = new Board(ctx, CANVAS_RES, GRID_LINE_NUM);

const plot = (f: CallableFunction) => {
    ctx.fillStyle = "red";
    for (var i = 0; i < CANVAS_RES; i++) {
        ctx.fillRect(i, CANVAS_RES - f(i), 1, 1);
    }
};

const polarPlot = (zeta: CallableFunction) => {
    ctx.fillStyle = "blue";
    const dthdt = TWOPI / 1000;
    for (let th = 0; th < TWOPI; th += dthdt) {
        const inner = zeta(th).Conj();
        const ans = CENTER.Sum(inner);
        ctx.fillRect(ans.x, ans.y, 2, 2);
    }
};

createPanelButton("plot");
createPanelButton("reset");
createPanelButton("grid");

Q("#reset-button").addEventListener("click", () => {
    resetCanvas(ctx, BACKGROUND, CANVAS_RES);
});

Q("#grid-button").addEventListener("click", () => {
    board.toggleGrid();
});

window.addEventListener("load", () => {
    QQ(".title").forEach((n) => (n.textContent = TITLE));

    ctx.fillStyle = "white";
    ctx.fillRect(CENTER.x, CENTER.y, 2, 2);

    const f = (x: number, a: number = 1000) => (x * x) / a;
    const g = (th: number) => {
        return rcis(300, th);
    };

    plot(f);
    polarPlot(g);
    console.log(`loading done`);
});
