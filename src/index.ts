import { Q } from "./utils.js";
import { drawCircle, drawDiagonal } from "./drawing.js";

const NUM_CELLS = 200;
const SIDE_PIXELS = 800;
const SIDE_CELLS = Math.floor(SIDE_PIXELS / NUM_CELLS);
const BACKGROUND = "grey";
const FILL = "black";

const app = Q("#app") as HTMLCanvasElement;
app.width = app.height = SIDE_PIXELS;
const ctx = app.getContext("2d") as CanvasRenderingContext2D;

app.addEventListener("click", (e) => {
    drawCircle(ctx, { x: e.offsetX, iy: e.offsetY }, 50, {
        sideCells: SIDE_CELLS,
        fill: FILL,
    });
});

Q("#draw-button").addEventListener("click", () => {
    drawDiagonal(ctx, NUM_CELLS, SIDE_CELLS);
});

Q("#reset-button").addEventListener("click", () => {
    ctx.fillStyle = BACKGROUND;
    ctx.fillRect(0, 0, SIDE_PIXELS, SIDE_PIXELS);
    ctx.fillStyle = FILL;
});

console.log("index loaded");
