import { Board } from "./mods/board.js";
import { resetCanvas } from "./mods/drawing.js";
import { abi, rcis, Complex } from "./mods/complex.js";
import { Q, QQ, Qbutton, makeFooter } from "./mods/qutils.js";

const TWOPI = Math.PI * 2;

const TITLE = "SchemePlot";
const BACKGROUND = "grey";
const GRID_LINE_NUM = 20;
const CANVAS_RES = 900;
const CENTER = abi(CANVAS_RES / 2, CANVAS_RES / 2);
const DEFAULT_COLOR = "white";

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
    const tmp = ctx.fillStyle;
    ctx.fillStyle = "red";

    for (var i = 0; i < CANVAS_RES; i++) {
        ctx.fillRect(i, CANVAS_RES - f(i), 1, 1);
    }

    ctx.fillStyle = tmp;
};

const polarPlot = (g: (th: number) => Complex) => {
    const tmp = ctx.fillStyle;
    ctx.fillStyle = "blue";

    const dthdt = TWOPI / 1000;
    for (let th = 0; th < TWOPI; th += dthdt) {
        const inner = g(th).Conj();
        const ans = CENTER.Sum(inner);
        ctx.fillRect(ans.x, ans.y, 2, 2);
    }

    ctx.fillStyle = tmp;
};

Q("#control-panel").appendChild(
    Qbutton("plotXy", () => {
        plot((x: number) => (x * x) / 1000);
    })
);

Q("#control-panel").appendChild(
    Qbutton("polarPlot", () => {
        polarPlot((th: number) => rcis(300, th));
    })
);

Q("#control-panel").appendChild(
    Qbutton("plot nth roots", () => {
        const tmp = ctx.fillStyle;
        ctx.fillStyle = "darkred";

        const n = 3;
        const c = rcis(27000000, 0);
        console.log(`the ${n}th roots of ${c.print()} are:`);
        (c.NthRoots(n) as Array<Complex>).forEach((w) => {
            console.log(w.print());
            const s = CENTER.Sum(w);
            ctx.fillRect(s.x, s.y, 6, 6);
        });

        ctx.fillStyle = tmp;
    })
);

Q("#control-panel").appendChild(
    Qbutton("grid", () => {
        board.toggleGrid();
        ctx.fillRect(CENTER.x - 1, CENTER.y - 1, 2, 2);
    })
);

Q("#control-panel").appendChild(
    Qbutton("reset", () => {
        resetCanvas(ctx, BACKGROUND, CANVAS_RES);
        const tmp = ctx.fillStyle;
        ctx.fillStyle = DEFAULT_COLOR;
        ctx.fillRect(CENTER.x - 1, CENTER.y - 1, 2, 2);
        ctx.fillStyle = tmp;
    })
);

window.addEventListener("load", () => {
    QQ(".title").forEach((n) => (n.textContent = TITLE));
    makeFooter();
    app.style.backgroundColor = BACKGROUND;
    ctx.fillStyle = DEFAULT_COLOR;
    ctx.fillRect(CENTER.x - 1, CENTER.y - 1, 2, 2);
    console.log(`loading done`);
});
